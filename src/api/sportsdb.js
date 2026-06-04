const BASE_URL = 'https://www.thesportsdb.com/api/v1/json/123';

export async function searchTeams(name) {
  const res = await fetch(`${BASE_URL}/searchteams.php?t=${encodeURIComponent(name)}`);
  if (!res.ok) throw new Error('Failed to search teams');
  const data = await res.json();
  return data.teams || [];
}

export async function getTeam(id) {
  const res = await fetch(`${BASE_URL}/lookupteam.php?id=${id}`);
  if (!res.ok) throw new Error('Failed to fetch team');
  const data = await res.json();
  return data.teams ? data.teams[0] : null;
}

export async function getTeamPlayers(id) {
  const res = await fetch(`${BASE_URL}/lookup_all_players.php?id=${id}`);
  if (!res.ok) throw new Error('Failed to fetch players');
  const data = await res.json();
  return data.player || [];
}

export async function getPlayer(id) {
  const res = await fetch(`${BASE_URL}/lookupplayer.php?id=${id}`);
  if (!res.ok) throw new Error('Failed to fetch player');
  const data = await res.json();
  return data.players ? data.players[0] : null;
}
