import React from 'react';
import { FlatList, Text, View } from 'react-native';
import { Page, Field, Button, s } from '../ui';
import NoteCard from '../components/NoteCard';
export default function NotesListScreen({ notes, create, open }) {
  const [query, setQuery] = React.useState('');
  const visible = notes.filter((n) =>
    (n.title + ' ' + n.content)
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <Page label="TH01   /   SỔ TAY" title="Ghi chú của tôi">
      <Button text="+  Tạo ghi chú" onPress={create} />
      <Field
        placeholder="Tìm trong ghi chú"
        value={query}
        onChangeText={setQuery}
      />
      <Text style={s.tag}>{visible.length} GHI CHÚ</Text>
      <FlatList
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        data={visible}
        keyExtractor={(n) => String(n.id)}
        ListEmptyComponent={
          <View style={s.card}>
            <Text style={s.heading}>
              {notes.length ? 'Không có kết quả' : 'Sổ tay còn trống'}
            </Text>
            <Text style={s.body}>
              {notes.length
                ? 'Thử một từ khóa khác.'
                : 'Chọn “Tạo ghi chú” để ghi lại lịch học hoặc ý tưởng đầu tiên.'}
            </Text>
          </View>
        }
        renderItem={({ item }) => <NoteCard note={item} open={open} />}
      />
    </Page>
  );
}
