import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

type CardType = {
  id: number;
  value: number;
  flipped: boolean;
  matched: boolean;
  seen: boolean;
};

const generateCards = (): CardType[] => {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

  return [...numbers, ...numbers]
    .sort(() => Math.random() - 0.5)
    .map((num, index) => ({
      id: index,
      value: num,
      flipped: false,
      matched: false,
      seen: false,
    }));
};

export default function HomeScreen() {
  const [cards, setCards] = useState<CardType[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [disabled, setDisabled] = useState(false);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  useEffect(() => {
    startGame();
  }, []);

  const startGame = () => {
    setCards(generateCards());
    setSelected([]);
    setDisabled(false);
    setScore(0);
    setMoves(0);
    setWon(false);
  };

  const handleCardPress = (index: number) => {
    if (disabled) return;

    const updatedCards = [...cards];
    const card = updatedCards[index];

    if (card.flipped || card.matched) return;

    if (card.seen) {
      setScore((prev) => prev - 1);
    }

    card.flipped = true;
    card.seen = true;

    const updatedSelected = [...selected, index];

    setCards(updatedCards);
    setSelected(updatedSelected);

    if (updatedSelected.length === 2) {
      setDisabled(true);
      setMoves((prev) => prev + 1);

      const [first, second] = updatedSelected;

      if (
        updatedCards[first].value ===
        updatedCards[second].value
      ) {
        updatedCards[first].matched = true;
        updatedCards[second].matched = true;

        setTimeout(() => {
          setCards([...updatedCards]);
          setSelected([]);
          setDisabled(false);

          setScore((prev) => prev + 20);

          const completed = updatedCards.every(
            (card) => card.matched
          );

          if (completed) {
            setWon(true);
          }
        }, 500);
      } else {
        setTimeout(() => {
          updatedCards[first].flipped = false;
          updatedCards[second].flipped = false;

          setCards([...updatedCards]);
          setSelected([]);
          setDisabled(false);
        }, 1000);
      }
    }
  };

  const getColor = (value: number) => {
    const colors = [
      '#ff6b6b',
      '#ffd93d',
      '#6bcB77',
      '#4d96ff',
      '#b983ff',
      '#ff8fab',
      '#00c2a8',
      '#ff9f1c',
    ];

    return colors[value - 1];
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>
          MEMORY MATCH
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>
              Score
            </Text>

            <Text style={styles.statValue}>
              {score}
            </Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statLabel}>
              Moves
            </Text>

            <Text style={styles.statValue}>
              {moves}
            </Text>
          </View>
        </View>

        <View style={styles.grid}>
          {cards.map((card, index) => (
            <TouchableOpacity
              key={card.id}
              activeOpacity={0.9}
              disabled={disabled}
              onPress={() =>
                handleCardPress(index)
              }
              style={[
                styles.card,

                card.flipped && styles.flippedCard,

                card.matched &&
                  styles.matchedCard,
              ]}
            >
              <Text
                style={[
                  styles.cardText,
                  {
                    color:
                      card.flipped ||
                      card.matched
                        ? getColor(card.value)
                        : '#94a3b8',
                  },
                ]}
              >
                {card.flipped ||
                card.matched
                  ? card.value
                  : '?'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {won && (
          <View style={styles.winBox}>
            <Text style={styles.winTitle}>
              YOU WON!
            </Text>

            <Text style={styles.winText}>
              Perfect memory skills 🎉
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.button}
          onPress={startGame}
        >
          <Text style={styles.buttonText}>
            PLAY AGAIN
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },

  scroll: {
    alignItems: 'center',
    paddingTop: 45,
    paddingBottom: 40,
  },

  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#0f172a',
    letterSpacing: 2,
    marginBottom: 28,
  },

  statsRow: {
    flexDirection: 'row',
    width: '90%',
    justifyContent: 'space-between',
    marginBottom: 24,
  },

  statBox: {
    width: '47%',
    backgroundColor: '#ffffff',
    paddingVertical: 18,
    borderRadius: 24,
    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 4,
  },

  statLabel: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '600',
  },

  statValue: {
    marginTop: 6,
    fontSize: 30,
    fontWeight: '900',
    color: '#2563eb',
  },

  grid: {
    width: '90%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  card: {
    width: '22%',
    aspectRatio: 1,
    borderRadius: 24,
    backgroundColor: '#e2e8f0',
    marginBottom: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  flippedCard: {
    backgroundColor: '#ffffff',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 5,
  },

  matchedCard: {
    backgroundColor: '#dcfce7',
  },

  cardText: {
    fontSize: 36,
    fontWeight: '900',
  },

  winBox: {
    width: '90%',
    backgroundColor: '#2563eb',
    padding: 22,
    borderRadius: 24,
    alignItems: 'center',
    marginTop: 24,
  },

  winTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#fff',
  },

  winText: {
    marginTop: 8,
    fontSize: 16,
    color: '#dbeafe',
  },

  button: {
    width: '90%',
    backgroundColor: '#0f172a',
    paddingVertical: 18,
    borderRadius: 24,
    alignItems: 'center',
    marginTop: 24,
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 1,
  },
});