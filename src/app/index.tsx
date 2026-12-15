
import { router } from 'expo-router';
import { useState } from 'react';

import TemaButon from '@/components/TemaButon';
import { useTema } from '@/context/TemaContext';

import {
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';

export default function HomeScreen() {
  const [ad, setAd] = useState('');
  const [mesaj, setMesaj] = useState('');

  const { anaRenk, arkaPlan, temaDegistir } = useTema();

  function girisYap() {
    if (ad.trim() === '') {
      setMesaj('Lütfen adınızı giriniz.');
    } else {
      setMesaj('Hoş geldin, ' + ad + '!');
    }
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: arkaPlan }
      ]}
    >

      <Text style={[styles.baslik, { color: anaRenk }]}>
        Öğrenci Bilgi Sistemi
      </Text>

      <Text style={styles.aciklama}>
        Lütfen adınızı giriniz.
      </Text>

      <TextInput
        style={styles.kutu}
        placeholder="Adınızı yazın"
        value={ad}
        onChangeText={setAd}
      />

      <TemaButon
        baslik="Adımı Onayla"
        onPress={girisYap}
      />

      <Text style={[styles.mesaj, { color: anaRenk }]}>
        {mesaj}
      </Text>

      <TemaButon
        baslik="Derslerim"
        onPress={() => router.push('/explore')}
      />

      <TemaButon
        baslik="Temayı Değiştir"
        onPress={temaDegistir}
        butonTipi="ozel"
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%', maxWidth: 640, alignSelf: 'center',
    padding: 25,
    justifyContent: 'center'
  },
  baslik: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20
  },
  aciklama: {
    fontSize: 17,
    marginBottom: 15
  },
  kutu: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#cccccc',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20
  },
  mesaj: {
    marginBottom: 20,
    fontSize: 18
  }
});
