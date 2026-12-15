import DersKart from '@/components/DersKart';
import { useTema } from '@/context/TemaContext';
import dersVerileri from '@/data/dersler.json';
import { useState } from 'react';
import { Button, ScrollView, StyleSheet, Text, TextInput } from 'react-native';

type Ders = {
  ad: string;
  kredi?: number;
};

export default function Derslerim() {

  const { anaRenk, arkaPlan } = useTema();

  const [goster, setGoster] = useState(true);
  const [arama, setArama] = useState('');
  const [yeniDers, setYeniDers] = useState('');
  const [yeniKredi, setYeniKredi] = useState('');
  const [hata, setHata] = useState('');

  const [dersler, setDersler] = useState<Ders[]>(dersVerileri);

  function dersEkle() {

    if (yeniDers.trim() === '') {
      setHata('Ders adı boş bırakılamaz.');
      return;
    }

    const krediDegeri = Number(yeniKredi);

    if (yeniKredi.trim() !== '' &&
        (!/^\d+$/.test(yeniKredi.trim()) ||
         !Number.isSafeInteger(krediDegeri) ||
         krediDegeri <= 0)) {

      setHata('Kredi pozitif bir tam sayı olmalıdır.');
      return;
    }

    if (dersler.some(ders =>
      ders.ad.toLocaleLowerCase('tr-TR') ===
      yeniDers.trim().toLocaleLowerCase('tr-TR')
    )) {
      setHata('Bu ders zaten kayıtlı.');
      return;
    }

    setDersler([
      ...dersler,
      {
        ad: yeniDers.trim(),
        kredi: yeniKredi.trim() === ''
          ? undefined
          : krediDegeri
      }
    ]);

    setYeniDers('');
    setYeniKredi('');
    setHata('');
  }

  const filtrelenenDersler = dersler.filter(ders =>
    ders.ad.toLocaleLowerCase('tr-TR').includes(
      arama.toLocaleLowerCase('tr-TR')
    )
  );

  return (
    <ScrollView
      style={{ backgroundColor: arkaPlan }}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >

      <Text style={[styles.baslik, { color: anaRenk }]}>
        Derslerim
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Yeni ders adı..."
        placeholderTextColor="#777777"
        value={yeniDers}
        onChangeText={setYeniDers}
      />

      <TextInput
        style={styles.input}
        placeholder="Kredi değeri..."
        placeholderTextColor="#777777"
        keyboardType="numeric"
        value={yeniKredi}
        onChangeText={setYeniKredi}
      />

      <Button
        title="Ders Ekle"
        color={anaRenk}
        onPress={dersEkle}
      />

      {hata !== '' && (
        <Text style={styles.hata}>{hata}</Text>
      )}

      <TextInput
        style={styles.input}
        placeholder="Ders ara..."
        placeholderTextColor="#777777"
        value={arama}
        onChangeText={setArama}
      />

      <Button
        title={goster ? 'Dersleri Gizle' : 'Dersleri Göster'}
        color={anaRenk}
        onPress={() => setGoster(!goster)}
      />

      {goster && filtrelenenDersler.map(ders => (
        <DersKart
          key={ders.ad}
          dersAdi={ders.ad}
          kredi={ders.kredi}
        />
      ))}

      {goster && filtrelenenDersler.length === 0 && (
        <Text style={{ color: anaRenk }}>
          Ders bulunamadı.
        </Text>
      )}

      <Text style={{ color: anaRenk }}>
        Toplam ders: {dersler.length}
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    width: '100%', maxWidth: 640, alignSelf: 'center',
    padding: 25,
    justifyContent: 'center'
  },
  baslik: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 25
  },
  input: {
    backgroundColor: 'white',
    color: 'black',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    marginTop: 15,
    fontSize: 16
  },
  hata: {
    color: 'red',
    fontSize: 16,
    marginTop: 10
  }
});