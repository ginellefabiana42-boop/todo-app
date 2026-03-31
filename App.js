import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  FlatList, 
  TextInput, 
  TouchableOpacity, 
  SafeAreaView 
} from 'react-native';

export default function App() {
  // 4pts: Default tasks in state
  const [tasks, setTasks] = useState([
    { key: '1', description: 'Setup Project', completed: true },
    { key: '2', description: 'Fix 500 Error', completed: true },
    { key: '3', description: 'Complete Assignment', completed: false },
  ]);

  const [text, setText] = useState('');

  // 2pts: Add task functionality
  const addTask = () => {
    if (text.trim().length > 0) {
      setTasks([...tasks, { 
        key: Date.now().toString(), 
        description: text, 
        completed: false 
      }]);
      setText('');
    }
  };

  const toggleTask = (key) => {
    setTasks(tasks.map(item => 
      item.key === key ? { ...item, completed: !item.completed } : item
    ));
  };

  // Part 2: renderItem using destructuring { item }
  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <TouchableOpacity 
        style={[styles.checkbox, item.completed && styles.checkboxChecked]} 
        onPress={() => toggleTask(item.key)}
      >
        {item.completed && <Text style={{color: 'white', fontSize: 10}}>✓</Text>}
      </TouchableOpacity>
      
      <Text style={[
        styles.itemText, 
        // 2pts: Strikethrough requirement
        item.completed && { textDecorationLine: 'line-through', textDecorationStyle: 'solid', color: 'gray' }
      ]}>
        {item.description}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>TODO LIST</Text>
      </View>

      <View style={styles.inputArea}>
        <TextInput
          style={styles.input}
          placeholder="New Task"
          value={text}
          onChangeText={setText}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.buttonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        renderItem={renderItem}
        keyExtractor={(item) => item.key}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#2089dc', padding: 20, alignItems: 'center' },
  headerTitle: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  inputArea: { flexDirection: 'row', padding: 20, backgroundColor: 'white' },
  input: { flex: 1, borderBottomWidth: 1, borderBottomColor: '#ccc', marginRight: 10, padding: 5 },
  addButton: { backgroundColor: '#2089dc', padding: 10, borderRadius: 5 },
  buttonText: { color: 'white', fontWeight: 'bold' },
  itemContainer: { flexDirection: 'row', padding: 15, backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: '#eee', alignItems: 'center' },
  itemText: { fontSize: 18, marginLeft: 15 },
  checkbox: { width: 20, height: 20, borderWidth: 2, borderColor: '#2089dc', borderRadius: 3, justifyContent: 'center', alignItems: 'center' },
  checkboxChecked: { backgroundColor: '#2089dc' }
});