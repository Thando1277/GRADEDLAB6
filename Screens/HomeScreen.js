import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { useState, useEffect } from 'react';
import { db } from '../FirebaseConfig';
import { collection, addDoc, deleteDoc, doc, onSnapshot, updateDoc } from 'firebase/firestore';
import TaskItem from '../Components/TakItem'

const HomeScreen = () => {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'tasks'), (snapshot) => {
      setTasks(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  const handleAddTask = async () => {
    if (!task.trim()) return;
    await addDoc(collection(db, 'tasks'), { title: task, completed: false });
    setTask('');
  };

  const handleDeleteTask = async (id) => {
    await deleteDoc(doc(db, 'tasks', id));
  };

  const handleToggleTask = async (id, completed) => {
    await updateDoc(doc(db, 'tasks', id), { completed: !completed });
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Add Task.."
        value={task}
        onChangeText={setTask}
        onSubmitEditing={handleAddTask}
      />
      <TouchableOpacity style={styles.addTaskBtn} onPress={handleAddTask}>
        <Text style={{ color: 'white' }}>Add Task</Text>
      </TouchableOpacity>
      <View style={styles.tasksContainer}>
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onDelete={() => handleDeleteTask(item.id)}
              onToggle={() => handleToggleTask(item.id, item.completed)}
            />
          )}
          ListEmptyComponent={<Text>No tasks yet!</Text>}
        />
      </View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    marginTop: 150,
    gap: 10,
  },
  addTaskBtn: {
    backgroundColor: 'green',
    borderRadius: 10,
    width: 100,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  input: {
    borderWidth: 1,
    width: 200,
    height: 30,
    padding: 5,
  },
  tasksContainer: {
    flex: 1,
    width: '90%',
    padding: 10,
  },
});
