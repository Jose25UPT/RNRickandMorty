import { useState } from 'react';
import { View, TextInput, ScrollView, FlatList, Text, StyleSheet, ActivityIndicator, RefreshControl } from 'react-native';
import { useCharacterList } from '../hooks/useCharacterList';
import CharacterCard from '../components/CharacterCard';
import { useNavigation } from '@react-navigation/native';
import { SPECIES_OPTIONS } from '../utils/constants';
import { useSafeAreaInsets } from 'react-native-safe-area-context'; // 👈 Clave para evitar solapamiento

export default function HomeScreen() {
  const insets = useSafeAreaInsets(); // Espacio seguro superior
  const [filters, setFilters] = useState({ name: '', status: '', species: '', gender: '' });
  const nav = useNavigation();
  
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, isError, refetch } = useCharacterList(filters);
  const allChars = data?.pages.flatMap(p => p.results) || [];

  if (isError) return <View style={styles.center}><Text>Error de conexión. Intenta más tarde.</Text></View>;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.filters}>
        {/* 🔍 Barra de búsqueda separada y visible */}
        <View style={styles.searchContainer}>
          <TextInput 
            style={styles.input} 
            placeholder="🔍 Buscar por nombre..." 
            value={filters.name}
            onChangeText={t => setFilters(f => ({ ...f, name: t }))}
            returnKeyType="search"
            clearButtonMode="while-editing"
            autoCapitalize="none"
          />
        </View>
        
        {/* Filtros horizontales */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
          {['', 'Alive', 'Dead', 'Unknown'].map(s => (
            <Text 
              key={s} 
              style={[styles.chip, filters.status === s && styles.chipActive]}
              onPress={() => setFilters(f => ({ ...f, status: s }))}
            >
              {s || 'Todos'}
            </Text>
          ))}
          {SPECIES_OPTIONS.filter(Boolean).map(sp => (
            <Text 
              key={sp} 
              style={[styles.chip, filters.species === sp && styles.chipActive]}
              onPress={() => setFilters(f => ({ ...f, species: sp }))}
            >
              {sp}
            </Text>
          ))}
        </ScrollView>
      </View>

      {/* 👇 keyboardShouldPersistTaps permite hacer clic en la búsqueda incluso con la lista scrolleada */}
      <FlatList
        data={allChars}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: 12 }}
        contentContainerStyle={{ paddingBottom: 20 }}
        keyboardShouldPersistTaps="handled" // ✅ SOLUCIONA EL PROBLEMA DE CLICK
        renderItem={({ item }) => (
          <CharacterCard 
            character={item} 
            onPress={() => nav.navigate('Detail', { id: item.id })} 
          />
        )}
        onEndReached={() => hasNextPage && fetchNextPage()}
        onEndReachedThreshold={0.3}
        refreshControl={<RefreshControl refreshing={false} onRefresh={refetch} />}
        ListFooterComponent={isFetchingNextPage ? <ActivityIndicator style={{ margin: 16 }} /> : null}
        ListEmptyComponent={!isLoading && <Text style={styles.empty}>No se encontraron personajes</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f7' },
  filters: { 
    backgroundColor: '#fff', 
    paddingHorizontal: 12, 
    paddingBottom: 12, 
    borderBottomWidth: 1, 
    borderBottomColor: '#e5e5ea',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 }
  },
  searchContainer: { marginBottom: 10 },
  input: { 
    backgroundColor: '#f2f2f7', 
    borderRadius: 12, 
    padding: 14, 
    fontSize: 15,
    fontWeight: '400'
  },
  chips: { flexDirection: 'row' },
  chip: { 
    paddingHorizontal: 12, 
    paddingVertical: 6, 
    backgroundColor: '#e5e5ea', 
    borderRadius: 16, 
    fontSize: 12, 
    fontWeight: '500', 
    marginRight: 6 
  },
  chipActive: { backgroundColor: '#007AFF', color: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  empty: { textAlign: 'center', marginTop: 40, color: '#888' }
});