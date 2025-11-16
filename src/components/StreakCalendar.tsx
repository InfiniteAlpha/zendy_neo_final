# StreakCalendar component visualizing last 30 days completion
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type StreakCalendarProps = {
  dates: string[]; // completion dates ISO strings for last 30 days
};

function getDateLabels() {
  const result = [];
  const today = new Date();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    result.push(d.toISOString().split('T')[0]);
  }
  return result;
}

export const StreakCalendar: React.FC<StreakCalendarProps> = ({ dates }) => {
  const labels = getDateLabels();
  return (
    <View style={styles.calendarRow}>
      {labels.map((date, idx) => {
        const filled = dates.includes(date);
        return (
          <View
            key={date}
            style={[
              styles.dot,
              { backgroundColor: filled ? '#51B4F9' : '#E0E5ED', borderColor: '#51B4F9' },
            ]}
          />
        );
      })}
      <Text style={styles.legend}>● = completed, ○ = missed (last 30 days)</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  calendarRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4, marginBottom: 2 },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 1,
    marginRight: 2,
  },
  legend: { fontSize: 10, color: '#aaa', marginLeft: 8 },
});

export default StreakCalendar;