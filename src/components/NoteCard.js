import React from 'react';
import { Pressable, Text } from 'react-native';
import { s } from '../ui';
export default function NoteCard({ note, open }) {
  return (
    <Pressable
      accessibilityRole="button"
      style={s.card}
      onPress={() => open(note.id)}
    >
      <Text style={s.heading} numberOfLines={2}>
        {note.title}
      </Text>
      <Text style={s.body} numberOfLines={2}>
        {note.content}
      </Text>
      <Text style={s.tag}>Xem chi tiết →</Text>
    </Pressable>
  );
}
