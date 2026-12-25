import React, { useState } from 'react';
import { ScrollView, Alert } from 'react-native';
import { Page, Button, Field } from '../ui';
export default function NoteFormScreen({ note, save, cancel }) {
  const [title, setTitle] = useState(note?.title ?? '');
  const [content, setContent] = useState(note?.content ?? '');
  function submit() {
    if (!title.trim() || !content.trim())
      return Alert.alert('Chưa thể lưu', 'Hãy nhập cả tiêu đề và nội dung.');
    save(title.trim(), content.trim());
  }
  return (
    <Page
      label="TH01   /   SỔ TAY"
      title={note ? 'Sửa ghi chú' : 'Tạo ghi chú'}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ gap: 14, paddingBottom: 22 }}
      >
        <Field placeholder="Tiêu đề" value={title} onChangeText={setTitle} />
        <Field
          placeholder="Nội dung"
          multiline
          style={{ minHeight: 160, textAlignVertical: 'top' }}
          value={content}
          onChangeText={setContent}
        />
        <Button text="Lưu ghi chú" onPress={submit} />
        <Button text="Hủy" color="#52617d" onPress={cancel} />
      </ScrollView>
    </Page>
  );
}
