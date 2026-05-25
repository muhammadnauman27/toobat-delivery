import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await axios.get('/api/users/leaderboard/top');
        setLeaderboard(res.data);
      } catch (err) {
        console.error('Error fetching leaderboard:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  if (loading) return <div>Loading leaderboard...</div>;

  const medalEmojis = ['🥇', '🥈', '🥉'];

  return (
    <div className="leaderboard-page">
      <h1>🏆 Leaderboard</h1>
      <table className="leaderboard-table">
        <thead>
          <tr>
            <th>Rank</th>
            <th>User</th>
            <th>Level</th>
            <th>XP</th>
            <th>Badge</th>
          </tr>
        </thead>
        <tbody>
          {leaderboard.map((entry, index) => (
            <tr key={entry._id} className={index < 3 ? 'top-3' : ''}>
              <td>{index < 3 ? medalEmojis[index] : index + 1}</td>
              <td>{entry.userId?.name || 'Anonymous'}</td>
              <td>{entry.level}</td>
              <td>{entry.totalXP}</td>
              <td>{entry.badge}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Leaderboard;
