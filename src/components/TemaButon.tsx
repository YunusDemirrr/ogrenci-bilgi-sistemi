
import { useTema } from '@/context/TemaContext';
import { Pressable, StyleSheet, Text } from 'react-native';

type ButonProps = {
  baslik: string;
  onPress: () => void;
  butonTipi?: 'normal' | 'ozel';
};

export default function TemaButon({
  baslik,
  onPress,
  butonTipi = 'normal'
}: ButonProps) {

  const { anaRenk } = useTema();

  const ozelMi = butonTipi === 'ozel';

  return (
    <Pressable
      style={[
        styles.buton,
        {
          backgroundColor: ozelMi ? 'white' : anaRenk,
          borderWidth: ozelMi ? 2 : 0,
          borderColor: anaRenk
        }
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.yazi,
          { color: ozelMi ? anaRenk : 'white' }
        ]}
      >
        {baslik}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  buton: {
    padding: 15,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 10
  },
  yazi: {
    fontSize: 18,
    fontWeight: 'bold'
  }
});
