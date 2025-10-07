import { Match } from '@/types';
import { mockMatches, mockAnalytics } from './mockData';

const API_BASE = '/admin/api';

// Simulate API delay for realistic loading states
const simulateDelay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Check if we're in development mode (mock data enabled)
const USE_MOCK_DATA = process.env.NODE_ENV === 'development';

export const api = {
  // Get all matches
  async getMatches(): Promise<Match[]> {
    if (USE_MOCK_DATA) {
      await simulateDelay(800);
      console.log('🔹 Using mock matches data');
      return mockMatches;
    }

    try {
      const response = await fetch(`${API_BASE}/matches`);
      if (!response.ok) throw new Error('Failed to fetch matches');
      return response.json();
    } catch (error) {
      console.log('🔹 Backend unavailable, using mock matches data');
      await simulateDelay(800);
      return mockMatches;
    }
  },

  // Fetch new fixtures from external API
  async fetchFixtures(leagueId: number = 39): Promise<{ success: boolean; fetchedCount: number }> {
    if (USE_MOCK_DATA) {
      await simulateDelay(1200);
      console.log('🔹 Mock: Fetching new fixtures');
      
      // Simulate adding new matches
      const newMatch: Match = {
        id: mockMatches.length + 1,
        home_team: "New Team A",
        away_team: "New Team B",
        league: "Premier League",
        match_date: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
        api_prediction: Math.random() > 0.5 ? "HOME_WIN" : "AWAY_WIN",
        api_confidence: Math.floor(Math.random() * 30) + 50, // 50-80%
        actual_result: null,
        is_correct: null
      };
      
      mockMatches.unshift(newMatch);
      
      return { success: true, fetchedCount: 1 };
    }

    try {
      const response = await fetch(`${API_BASE}/matches/fetch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leagueId }),
      });
      if (!response.ok) throw new Error('Failed to fetch fixtures');
      return response.json();
    } catch (error) {
      console.log('🔹 Backend unavailable, using mock fixture fetch');
      await simulateDelay(1200);
      return { success: true, fetchedCount: 5 };
    }
  },

  // Log match result
  async logResult(matchId: number, actualResult: string): Promise<{ success: boolean }> {
    if (USE_MOCK_DATA) {
      await simulateDelay(600);
      console.log(`🔹 Mock: Logging result for match ${matchId} - ${actualResult}`);
      
      // Find and update the match
      const matchIndex = mockMatches.findIndex(match => match.id === matchId);
      if (matchIndex !== -1) {
        const match = mockMatches[matchIndex];
        match.actual_result = actualResult;
        match.is_correct = match.api_prediction === actualResult;
        
        console.log(`🔹 Match ${matchId} updated: ${match.home_team} vs ${match.away_team}`);
        console.log(`🔹 Prediction: ${match.api_prediction}, Actual: ${actualResult}, Correct: ${match.is_correct}`);
      }
      
      return { success: true };
    }

    try {
      const response = await fetch(`${API_BASE}/matches/${matchId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ actual_result: actualResult }),
      });
      if (!response.ok) throw new Error('Failed to log result');
      return response.json();
    } catch (error) {
      console.log('🔹 Backend unavailable, using mock result logging');
      await simulateDelay(600);
      return { success: true };
    }
  },

  // Get analytics
  async getAnalytics(): Promise<any> {
    if (USE_MOCK_DATA) {
      await simulateDelay(400);
      
      // Calculate real-time analytics from mock data
      const validatedMatches = mockMatches.filter(m => m.actual_result !== null);
      const correctPredictions = validatedMatches.filter(m => m.is_correct).length;
      const accuracy = validatedMatches.length > 0 
        ? Math.round((correctPredictions / validatedMatches.length) * 100) 
        : 0;
      
      const analytics = {
        total_matches: mockMatches.length,
        validated_matches: validatedMatches.length,
        correct_predictions: correctPredictions,
        accuracy_percentage: accuracy,
        recent_trend: [45, 48, 52, 50, accuracy] // Include current accuracy in trend
      };
      
      console.log('🔹 Using mock analytics:', analytics);
      return analytics;
    }

    try {
      const response = await fetch(`${API_BASE}/analytics`);
      if (!response.ok) throw new Error('Failed to fetch analytics');
      return response.json();
    } catch (error) {
      console.log('🔹 Backend unavailable, using mock analytics');
      await simulateDelay(400);
      return mockAnalytics;
    }
  }
};