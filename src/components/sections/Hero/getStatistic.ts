import { buildFetchOptions, getEnv } from '@/utils';

export async function getStatistic() {
  const url = `${getEnv('API_URL')}website/event/stat`
  const options = buildFetchOptions({ method: 'POST' });
  const response = await fetch(url, options);
  const data = await response.json();
  const result = {
    ['event_count']: {
      key: 'event_count',
      title: 'проведённых мероприятий',
      value: '-',
    },
    ['participants_count']: {
      key: 'participants_count',
      title: 'уникальных участников',
      value: '-',
    },
    ['volunteer_count']: {
      key: 'volunteer_count',
      title: 'уникальных волонтеров',
      value: '-',
    },
    ['finishes']: {
      key: 'finishes',
      title: 'финишей',
      value: '-',
    },
    ['average_finish_time']: {
      key: 'average_finish_time',
      title: 'среднее время финиша',
      value: '-',
    },
    ['average_finishes_per_participant']: {
      key: 'average_finishes_per_participant',
      title: 'среднее число финишей на участника',
      value: '-',
    },
  };

  Object.entries(data.result).forEach(([key, value]) => {
    if (key in result) {
      result[key as keyof typeof result].value = Number.isInteger(value)
        ? Number(value).toLocaleString()
        : String(value);
    }
  })
  return Object.values(result)
}
