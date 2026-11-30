import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';

import AddTask from './components/AddTask';
import TaskList from './components/TaskList';
import styles from './styles';
import useTodos from './hooks/useTodos';

export default function App() {
  const { tasks, addTask, toggleTask, removeTask } = useTodos();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>To Do List</Text>
      <AddTask onAddTask={addTask} />

      <TaskList 
        tasks={tasks} 
        onToggle={toggleTask} 
        onRemove={removeTask}
      />

      <StatusBar style="auto" />
    </View>
  );
}

