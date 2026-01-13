import { DashboardLayout } from '@/layouts/DashboardLayout';
import { Trophy, Medal, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const leaderboardData = [
  { rank: 1, name: 'Alice Chen', points: 12500, courses: 15, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
  { rank: 2, name: 'Bob Smith', points: 11200, courses: 12, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  { rank: 3, name: 'Carol Johnson', points: 10800, courses: 14, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
  { rank: 4, name: 'David Lee', points: 9500, courses: 11, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
  { rank: 5, name: 'Eva Martinez', points: 8900, courses: 10, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop' },
  { rank: 6, name: 'Frank Wilson', points: 8200, courses: 9, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
  { rank: 7, name: 'Grace Kim', points: 7800, courses: 8, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' },
  { rank: 8, name: 'John Doe', points: 7200, courses: 8, avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop', isCurrentUser: true },
];

const getRankIcon = (rank: number) => {
  if (rank === 1) return <Trophy className="w-6 h-6 text-warning" />;
  if (rank === 2) return <Medal className="w-6 h-6 text-muted-foreground" />;
  if (rank === 3) return <Award className="w-6 h-6 text-amber-600" />;
  return null;
};

const getRankBg = (rank: number) => {
  if (rank === 1) return 'bg-warning/10 border-warning/30';
  if (rank === 2) return 'bg-muted border-muted-foreground/20';
  if (rank === 3) return 'bg-amber-100 border-amber-300 dark:bg-amber-900/20 dark:border-amber-600/30';
  return 'bg-card border-border';
};

export const Leaderboard = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            Leaderboard
          </h1>
          <p className="text-muted-foreground mt-1">
            See how you rank among other learners
          </p>
        </div>

        {/* Top 3 Podium */}
        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-8">
          {/* 2nd Place */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center pt-8"
          >
            <div className="relative inline-block mb-3">
              <img 
                src={leaderboardData[1].avatar}
                alt={leaderboardData[1].name}
                className="w-16 h-16 rounded-full object-cover border-4 border-muted-foreground/50"
              />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                <span className="font-bold text-foreground">2</span>
              </div>
            </div>
            <p className="font-medium text-foreground text-sm">{leaderboardData[1].name}</p>
            <p className="text-sm text-primary font-semibold">{leaderboardData[1].points.toLocaleString()} pts</p>
          </motion.div>

          {/* 1st Place */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-center"
          >
            <div className="relative inline-block mb-3">
              <Trophy className="w-8 h-8 text-warning mx-auto mb-2" />
              <img 
                src={leaderboardData[0].avatar}
                alt={leaderboardData[0].name}
                className="w-20 h-20 rounded-full object-cover border-4 border-warning"
              />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-warning flex items-center justify-center">
                <span className="font-bold text-warning-foreground">1</span>
              </div>
            </div>
            <p className="font-medium text-foreground">{leaderboardData[0].name}</p>
            <p className="text-sm text-primary font-semibold">{leaderboardData[0].points.toLocaleString()} pts</p>
          </motion.div>

          {/* 3rd Place */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center pt-12"
          >
            <div className="relative inline-block mb-3">
              <img 
                src={leaderboardData[2].avatar}
                alt={leaderboardData[2].name}
                className="w-14 h-14 rounded-full object-cover border-4 border-amber-500"
              />
              <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full bg-amber-500 flex items-center justify-center">
                <span className="font-bold text-primary-foreground text-sm">3</span>
              </div>
            </div>
            <p className="font-medium text-foreground text-sm">{leaderboardData[2].name}</p>
            <p className="text-sm text-primary font-semibold">{leaderboardData[2].points.toLocaleString()} pts</p>
          </motion.div>
        </div>

        {/* Full Leaderboard */}
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="divide-y divide-border">
            {leaderboardData.map((user, index) => (
              <motion.div
                key={user.rank}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`flex items-center gap-4 p-4 ${
                  user.isCurrentUser ? 'bg-primary/5' : ''
                } ${getRankBg(user.rank)} border-l-4`}
              >
                <div className="w-8 text-center font-bold text-muted-foreground">
                  {getRankIcon(user.rank) || `#${user.rank}`}
                </div>
                <img 
                  src={user.avatar}
                  alt={user.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1">
                  <p className="font-medium text-foreground">
                    {user.name}
                    {user.isCurrentUser && (
                      <span className="ml-2 text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                        You
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-muted-foreground">{user.courses} courses completed</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary">{user.points.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">points</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Leaderboard;
