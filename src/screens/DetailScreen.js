import { View, Text, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { Image } from 'expo-image';
import { useCharacterDetail } from '../hooks/useCharacterDetail';
import StatusBadge from '../components/StatusBadge';
import { capitalize, formatEpisodeCode } from '../utils/constants';

export default function DetailScreen({ route }) {
  const { id } = route.params;
  const { character, origin, currentLocation, episodes, isLoading } = useCharacterDetail(id);

  if (isLoading) return <View style={styles.center}><ActivityIndicator size="large" color="#007AFF" /></View>;
  if (!character) return <View style={styles.center}><Text>Personaje no encontrado</Text></View>;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: character.image }} style={styles.hero} contentFit="cover" />
      
      <View style={styles.header}>
        <Text style={styles.name}>{character.name}</Text>
        <StatusBadge status={character.status} />
        <View style={styles.meta}>
          <Text style={styles.metaText}>Especie: {capitalize(character.species)}</Text>
          <Text style={styles.metaText}>Tipo: {character.type || 'N/A'}</Text>
          <Text style={styles.metaText}>Género: {character.gender}</Text>
          <Text style={styles.metaText}>Creado: {new Date(character.created).toLocaleDateString()}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📍 Ubicaciones</Text>
        <Text style={styles.loc}><Text style={styles.bold}>Origen:</Text> {origin?.name || 'Desconocido'} ({origin?.dimension || '-'})</Text>
        <Text style={styles.loc}><Text style={styles.bold}>Actual:</Text> {currentLocation?.name || 'Desconocido'} ({currentLocation?.dimension || '-'})</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📺 Episodios ({character.episode?.length || 0})</Text>
        {episodes.map(ep => (
          <Text key={ep.id} style={styles.epItem}>• {ep.episode} - {ep.name} ({ep.air_date})</Text>
        ))}
        {character.episode?.length > 6 && <Text style={styles.more}>...y {character.episode.length - 6} más</Text>}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  hero: { width: '100%', height: 280 },
  header: { backgroundColor: '#fff', padding: 16, borderBottomWidth: 1, borderBottomColor: '#eee' },
  name: { fontSize: 26, fontWeight: '800', marginBottom: 8 },
  meta: { marginTop: 12 },
  metaText: { fontSize: 14, color: '#444', marginBottom: 4 },
  section: { backgroundColor: '#fff', margin: 12, padding: 14, borderRadius: 12, elevation: 2 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 10 },
  loc: { fontSize: 14, marginBottom: 6, color: '#333' },
  bold: { fontWeight: '600' },
  epItem: { fontSize: 13, marginBottom: 4, color: '#444' },
  more: { fontSize: 12, color: '#007AFF', marginTop: 6, fontStyle: 'italic' }
});