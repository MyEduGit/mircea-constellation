const BASE = 'https://www.googleapis.com/youtube/v3';

async function get(path, params, token) {
  const url = new URL(`${BASE}${path}`);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url.toString(), {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`YouTube API ${res.status}: ${await res.text()}`);
  return res.json();
}

export async function fetchUploadsPlaylistId(token) {
  const data = await get('/channels', { part: 'contentDetails', mine: true }, token);
  return data.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
}

export async function fetchAllVideos(token, onPage) {
  const uploadsId = await fetchUploadsPlaylistId(token);
  if (!uploadsId) throw new Error('No uploads playlist found');

  let pageToken = undefined;
  let allItems = [];

  do {
    const params = {
      part: 'snippet,status',
      playlistId: uploadsId,
      maxResults: 50,
      ...(pageToken ? { pageToken } : {}),
    };
    const data = await get('/playlistItems', params, token);
    allItems = allItems.concat(data.items || []);
    pageToken = data.nextPageToken;
    if (onPage) onPage(allItems.length);
  } while (pageToken);

  // Fetch video stats in batches of 50
  const ids = allItems.map(i => i.snippet.resourceId.videoId);
  const stats = await fetchVideoStats(token, ids);

  return allItems.map(item => {
    const id = item.snippet.resourceId.videoId;
    return {
      id,
      title: item.snippet.title,
      thumbnail: item.snippet.thumbnails?.medium?.url,
      publishedAt: item.snippet.publishedAt,
      privacyStatus: item.status?.privacyStatus ?? 'unknown',
      stats: stats[id] ?? {},
    };
  });
}

async function fetchVideoStats(token, ids) {
  const result = {};
  for (let i = 0; i < ids.length; i += 50) {
    const batch = ids.slice(i, i + 50);
    const data = await get('/videos', {
      part: 'statistics,contentDetails',
      id: batch.join(','),
    }, token);
    (data.items || []).forEach(item => {
      result[item.id] = {
        views: item.statistics?.viewCount,
        likes: item.statistics?.likeCount,
        comments: item.statistics?.commentCount,
        duration: item.contentDetails?.duration,
      };
    });
  }
  return result;
}
