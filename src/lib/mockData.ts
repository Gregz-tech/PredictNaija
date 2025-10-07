import { Match } from '@/types';

export const mockMatches: Match[] = [
  {
    id: 1,
    home_team: "Manchester United",
    away_team: "Liverpool",
    league: "Premier League",
    match_date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // Tomorrow
    api_prediction: "HOME_WIN",
    api_confidence: 72,
    actual_result: null,
    is_correct: null
  },
  {
    id: 2,
    home_team: "Arsenal",
    away_team: "Chelsea",
    league: "Premier League",
    match_date: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    api_prediction: "DRAW",
    api_confidence: 45,
    actual_result: "HOME_WIN",
    is_correct: false
  },
  {
    id: 3,
    home_team: "Manchester City",
    away_team: "Tottenham",
    league: "Premier League",
    match_date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // Yesterday
    api_prediction: "HOME_WIN",
    api_confidence: 68,
    actual_result: "HOME_WIN",
    is_correct: true
  },
  {
    id: 4,
    home_team: "Newcastle",
    away_team: "Brighton",
    league: "Premier League",
    match_date: new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString(), // 3 hours from now
    api_prediction: "AWAY_WIN",
    api_confidence: 58,
    actual_result: null,
    is_correct: null
  },
  {
    id: 5,
    home_team: "Aston Villa",
    away_team: "West Ham",
    league: "Premier League",
    match_date: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(), // 2 days ago
    api_prediction: "HOME_WIN",
    api_confidence: 63,
    actual_result: "DRAW",
    is_correct: false
  },
  {
    id: 6,
    home_team: "Crystal Palace",
    away_team: "Brentford",
    league: "Premier League",
    match_date: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), // 12 hours ago
    api_prediction: "DRAW",
    api_confidence: 52,
    actual_result: "DRAW",
    is_correct: true
  },
  {
    id: 7,
    home_team: "Wolves",
    away_team: "Everton",
    league: "Premier League",
    match_date: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(), // 6 hours from now
    api_prediction: "HOME_WIN",
    api_confidence: 59,
    actual_result: null,
    is_correct: null
  },
  {
    id: 8,
    home_team: "Fulham",
    away_team: "Nottingham Forest",
    league: "Premier League",
    match_date: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(), // 36 hours ago
    api_prediction: "AWAY_WIN",
    api_confidence: 48,
    actual_result: "HOME_WIN",
    is_correct: false
  },
  {
    id: 9,
    home_team: "Bournemouth",
    away_team: "Burnley",
    league: "Premier League",
    match_date: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(), // 18 hours ago
    api_prediction: "HOME_WIN",
    api_confidence: 71,
    actual_result: "HOME_WIN",
    is_correct: true
  },
  {
    id: 10,
    home_team: "Sheffield United",
    away_team: "Luton Town",
    league: "Premier League",
    match_date: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(), // 12 hours from now
    api_prediction: "DRAW",
    api_confidence: 49,
    actual_result: null,
    is_correct: null
  }
];

export const mockAnalytics = {
  total_matches: 10,
  validated_matches: 6,
  correct_predictions: 3,
  accuracy_percentage: 50, // 3 correct out of 6 validated = 50%
  recent_trend: [45, 50, 48, 52, 50]
};