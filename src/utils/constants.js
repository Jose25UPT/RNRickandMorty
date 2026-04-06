export const STATUS_COLORS = {
  Alive: '#53c453',
  Dead: '#b34a47',
  Unknown: '#9e9e9e'
};

export const SPECIES_OPTIONS = ['', 'Human', 'Alien', 'Humanoid', 'Poopybutthole', 'Mythological Creature', 'Animal', 'Disease', 'Robot', 'Cronenberg'];
export const GENDER_OPTIONS = ['', 'Female', 'Male', 'Genderless', 'Unknown'];

export const formatEpisodeCode = (episodeUrl) => {
  const ep = episodeUrl.split('/').pop();
  return ep ? `Ep. ${ep}` : '';
};

export const capitalize = (str) => str?.charAt(0).toUpperCase() + str.slice(1);