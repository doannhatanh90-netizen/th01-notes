import React, { useState, useRef } from 'react';
import { Alert, BackHandler } from 'react-native';
import List from './src/screens/NotesListScreen';
import Detail from './src/screens/NoteDetailScreen';
import Form from './src/screens/NoteFormScreen';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [screen, setScreen] = useState('list');
  const [id, setId] = useState(null);
  const nextId = useRef(1);
  const note = notes.find((item) => item.id === id);
  const home = () => setScreen('list');
  React.useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (screen === 'list') return false;
      setScreen(screen === 'form' && note ? 'detail' : 'list');
      return true;
    });
    return () => sub.remove();
  }, [screen, note]);
  function save(title, content) {
    const saved = { id: note?.id ?? nextId.current++, title, content };
    setNotes((old) =>
      note ? old.map((n) => (n.id === saved.id ? saved : n)) : [saved, ...old],
    );
    setId(saved.id);
    setScreen('detail');
  }
  function remove() {
    Alert.alert('Xóa ghi chú?', note.title, [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: () => {
          setNotes((old) => old.filter((n) => n.id !== id));
          home();
        },
      },
    ]);
  }
  if (screen === 'form')
    return (
      <Form
        note={note}
        save={save}
        cancel={() => setScreen(note ? 'detail' : 'list')}
      />
    );
  if (screen === 'detail' && note)
    return (
      <Detail
        note={note}
        home={home}
        edit={() => setScreen('form')}
        remove={remove}
      />
    );
  return (
    <List
      notes={notes}
      create={() => {
        setId(null);
        setScreen('form');
      }}
      open={(key) => {
        setId(key);
        setScreen('detail');
      }}
    />
  );
}
