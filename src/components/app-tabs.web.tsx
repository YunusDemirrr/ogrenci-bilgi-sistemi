import { Tabs, TabList, TabTrigger, TabSlot } from 'expo-router/ui';
import { StyleSheet, Text } from 'react-native';
import { useTema } from '@/context/TemaContext';

export default function AppTabs() {
  const { anaRenk } = useTema();
  return (
    <Tabs>
      <TabSlot style={{ flex: 1, minHeight: 0 }} />
      <TabList style={styles.menu}>
        <TabTrigger name="home" href="/" style={styles.link}>
          <Text style={[styles.label, { color: anaRenk }]}>Ana Sayfa</Text>
        </TabTrigger>
        <TabTrigger name="explore" href="/explore" style={styles.link}>
          <Text style={[styles.label, { color: anaRenk }]}>Derslerim</Text>
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}
const styles = StyleSheet.create({
  menu: { backgroundColor: 'white', justifyContent: 'center', borderTopWidth: 1, borderColor: '#dbe3ef' },
  link: { padding: 18, alignItems: 'center', flex: 1, maxWidth: 280 },
  label: { fontSize: 16, fontWeight: '700' }
});
