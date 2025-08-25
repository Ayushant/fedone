import { Decision, SimulationSession } from '../types';
import { decisionsData } from '../data/decisions';

export interface ScoreStatistics {
  yourScore: number;
  yourPercentile: number;
  medianScore: number;
  highestScore: number;
  lowestScore: number;
  instructorScore: number;
  totalScore: number;
}

// Mock data representing all completed sessions for comparison
// In a real application, this would come from the backend
const mockCompletedSessions: SimulationSession[] = [
  {
    id: "1",
    user_id: "user1",
    session_name: "Area Manager Simulation",
    start_time: new Date().toISOString(),
    end_time: new Date().toISOString(),
    current_decision: 8,
    is_completed: true,
    total_score: 85,
    created_at: new Date().toISOString(),
  },
  {
    id: "2",
    user_id: "user2",
    session_name: "Area Manager Simulation",
    start_time: new Date().toISOString(),
    end_time: new Date().toISOString(),
    current_decision: 8,
    is_completed: true,
    total_score: 72,
    created_at: new Date().toISOString(),
  },
  {
    id: "3",
    user_id: "user3",
    session_name: "Area Manager Simulation",
    start_time: new Date().toISOString(),
    end_time: new Date().toISOString(),
    current_decision: 8,
    is_completed: true,
    total_score: 91,
    created_at: new Date().toISOString(),
  },
  {
    id: "4",
    user_id: "user4",
    session_name: "Area Manager Simulation",
    start_time: new Date().toISOString(),
    end_time: new Date().toISOString(),
    current_decision: 8,
    is_completed: true,
    total_score: 58,
    created_at: new Date().toISOString(),
  },
  {
    id: "5",
    user_id: "user5",
    session_name: "Area Manager Simulation",
    start_time: new Date().toISOString(),
    end_time: new Date().toISOString(),
    current_decision: 8,
    is_completed: true,
    total_score: 67,
    created_at: new Date().toISOString(),
  },
  {
    id: "6",
    user_id: "user6",
    session_name: "Area Manager Simulation",
    start_time: new Date().toISOString(),
    end_time: new Date().toISOString(),
    current_decision: 8,
    is_completed: true,
    total_score: 79,
    created_at: new Date().toISOString(),
  },
  {
    id: "7",
    user_id: "user7",
    session_name: "Area Manager Simulation",
    start_time: new Date().toISOString(),
    end_time: new Date().toISOString(),
    current_decision: 8,
    is_completed: true,
    total_score: 88,
    created_at: new Date().toISOString(),
  },
  {
    id: "8",
    user_id: "user8",
    session_name: "Area Manager Simulation",
    start_time: new Date().toISOString(),
    end_time: new Date().toISOString(),
    current_decision: 8,
    is_completed: true,
    total_score: 45,
    created_at: new Date().toISOString(),
  },
  {
    id: "9",
    user_id: "user9",
    session_name: "Area Manager Simulation",
    start_time: new Date().toISOString(),
    end_time: new Date().toISOString(),
    current_decision: 8,
    is_completed: true,
    total_score: 63,
    created_at: new Date().toISOString(),
  },
  {
    id: "10",
    user_id: "user10",
    session_name: "Area Manager Simulation",
    start_time: new Date().toISOString(),
    end_time: new Date().toISOString(),
    current_decision: 8,
    is_completed: true,
    total_score: 74,
    created_at: new Date().toISOString(),
  }
];

export function calculateMaxScore(): number {
  return decisionsData.reduce((sum, d) => sum + Math.max(...d.options.map(o => o.score)), 0);
}

export function calculateScoreBasedOnDecisions(decisions: Decision[]): number {
  return decisions.reduce((total, decision) => {
    const decisionData = decisionsData.find(d => d.number === decision.decision_number);
    if (!decisionData) return total;
    
    const selectedOption = decisionData.options.find(opt => opt.id === decision.selected_option);
    return total + (selectedOption?.score || 0);
  }, 0);
}

export function calculatePercentile(score: number, allScores: number[]): number {
  const sortedScores = allScores.sort((a, b) => a - b);
  const rank = sortedScores.filter(s => s < score).length;
  return Math.round((rank / sortedScores.length) * 100);
}

export function calculateMedian(scores: number[]): number {
  const sortedScores = scores.sort((a, b) => a - b);
  const mid = Math.floor(sortedScores.length / 2);
  
  if (sortedScores.length % 2 === 0) {
    return (sortedScores[mid - 1] + sortedScores[mid]) / 2;
  } else {
    return sortedScores[mid];
  }
}

export function calculateScoreStatistics(
  currentSession: SimulationSession,
  decisions: Decision[],
  instructorScore: number = 0
): ScoreStatistics {
  // Calculate the actual score based on student's decisions
  const actualScore = calculateScoreBasedOnDecisions(decisions);
  
  // Get all scores for comparison (including current session)
  const allScores = [...mockCompletedSessions.map(s => s.total_score), actualScore];
  
  const medianScore = calculateMedian([...allScores]);
  const highestScore = Math.max(...allScores);
  const lowestScore = Math.min(...allScores);
  const percentile = calculatePercentile(actualScore, allScores);
  const maxScore = calculateMaxScore();

  return {
    yourScore: actualScore,
    yourPercentile: percentile,
    medianScore,
    highestScore,
    lowestScore,
    instructorScore,
    totalScore: maxScore
  };
}

// Function to get mock sessions for testing
export function getMockCompletedSessions(): SimulationSession[] {
  return mockCompletedSessions;
}
