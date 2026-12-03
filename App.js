import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';

export default function App() {
  const [text, setText] = useState('');     // chữ đang gõ trong ô nhập
  const [result, setResult] = useState(''); // nội dung đã lưu

  const luu = () => {
    if (text.trim() === '') return; // rỗng hoặc toàn dấu cách: dừng, giữ kết quả cũ
    setResult(text.trim());         // lưu chữ đã bỏ khoảng trắng đầu/cuối
  };

  const xoa = () => {
    setText('');   // làm rỗng ô nhập
    setResult(''); // làm rỗng kết quả
  };

  return (
    <View style={{ padding: 30, marginTop: 50 }}>
      <Text>Ghi nhớ nhanh</Text>
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Nhập nội dung"
        style={{ borderWidth: 1, padding: 8, marginVertical: 10 }}
      />
      <TouchableOpacity onPress={luu} style={{ borderWidth: 1, padding: 8, marginBottom: 8 }}>
        <Text style={{ textAlign: 'center' }}>Lưu</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={xoa} style={{ borderWidth: 1, padding: 8, marginBottom: 10 }}>
        <Text style={{ textAlign: 'center' }}>Xóa</Text>
      </TouchableOpacity>
      <Text>
        {result === '' ? 'Chưa lưu nội dung' : 'Nội dung đã lưu: ' + result}
      </Text>
    </View>
  );
}
