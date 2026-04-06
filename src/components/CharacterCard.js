import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import StatusBadge from './StatusBadge';
import { capitalize } from '../utils/constants';

export default function CharacterCard({ character, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <Image source={{ uri: character.image }} style={styles.img} contentFit="cover" />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{character.name}</Text>
        <StatusBadge status={character.status} />
        <Text style={styles.species} numberOfLines={1}>{character.species}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { width: '48%', backgroundColor: '#fff', borderRadius: 12, overflow: 'hidden', marginBottom: 12, elevation: 3 },
  img: { width: '100%', height: 140 },
  info: { padding: 10 },
  name: { fontSize: 14, fontWeight: '700', marginBottom: 4 },
  species: { fontSize: 11, color: '#666', marginTop: 6 }
});