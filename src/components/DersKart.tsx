import { useTema } from '@/context/TemaContext';
import { StyleSheet, Text, View } from 'react-native';

type DersKartProps = {
  dersAdi: string;
  kredi?: number;
};

export default function DersKart({ dersAdi, kredi }: DersKartProps) {

  const { anaRenk } = useTema();

  return (
    <View style={[
      styles.kart,
      { borderLeftColor: anaRenk }
    ]}>

      <Text style={[
        styles.baslik,
        { color: anaRenk }
      ]}>
        {dersAdi}
      </Text>

      <Text style={styles.aciklama}>
        Kayıtlı ders
      </Text>

      <Text style={[
        styles.kredi,
        { color: anaRenk }
      ]}>
        Kredi: {kredi ?? 'Belirtilmedi'}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  kart: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 10,
    borderLeftWidth: 5
  },

  baslik: {
    fontSize: 20,
    fontWeight: 'bold'
  },

  aciklama: {
    fontSize: 14,
    color: '#666666'
  },

  kredi: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8
  }
});