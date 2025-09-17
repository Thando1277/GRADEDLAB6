import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const TaskItem = ({ task, onDelete, onToggle }) => (
  <View style={styles.itemContainer}>
    <Text
      style={[
        styles.taskText,
        task.completed && { textDecorationLine: 'line-through', color: 'gray' },
      ]}
      onPress={onToggle}
    >
      {task.title}
    </Text>
    <TouchableOpacity style={styles.deleteBtn} onPress={onDelete} activeOpacity={0.7}>
      <Text style={styles.deleteText}>Delete</Text>
    </TouchableOpacity>
  </View>
);

export default TaskItem;

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    marginVertical: 5,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
  },
  taskText: {
    fontSize: 16,
  },
  deleteBtn: {
    backgroundColor: 'red',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 5,
  },
  deleteText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
