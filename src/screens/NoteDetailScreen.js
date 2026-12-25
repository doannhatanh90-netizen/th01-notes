import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Page, Button, s } from '../ui';
export default function NoteDetailScreen({ note, home, edit, remove }) {
  return (
    <Page label="TH01   /   SỔ TAY" title="Chi tiết ghi chú">
      <Button text="←  Về danh sách" onPress={home} />
      <ScrollView>
        <View style={s.card}>
          <Text style={s.heading}>{note.title}</Text>
          <Text selectable style={s.body}>
            {note.content}
          </Text>
        </View>
        <View style={s.row}>
          <Button text="Chỉnh sửa" onPress={edit} />
          <Button text="Xóa" color="#aa3145" onPress={remove} />
        </View>
      </ScrollView>
    </Page>
  );
}
