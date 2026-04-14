import { motion } from 'motion/react';
import { Trophy } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { getScores, type ScoreEntry } from '@/lib/storage';

interface ScoreHistoryProps {
  username: string;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function resultBadge(result: ScoreEntry['result']) {
  if (result === 'Win') {
    return <Badge className="bg-green-500 text-white border-transparent">Win</Badge>;
  }
  if (result === 'Lose') {
    return <Badge variant="destructive">Lose</Badge>;
  }
  return <Badge variant="secondary">Tie</Badge>;
}

export function ScoreHistory({ username }: ScoreHistoryProps) {
  const scores = getScores(username);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="w-full max-w-2xl mx-auto mt-6"
    >
      <Card className="border-2 border-amber-400 bg-amber-50/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-amber-900">
            <Trophy className="w-5 h-5" />
            Score History
          </CardTitle>
          <CardDescription className="text-amber-700">
            {scores.length === 0
              ? 'No games played yet'
              : `${username}'s last ${scores.length} game${scores.length > 1 ? 's' : ''}`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {scores.length === 0 ? (
            <p className="text-center text-amber-600 py-4">Play a game to see your history!</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-amber-800">Date</TableHead>
                  <TableHead className="text-amber-800">Score</TableHead>
                  <TableHead className="text-amber-800">Result</TableHead>
                  <TableHead className="text-amber-800">Chests Opened</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {scores.map((entry, i) => (
                  <TableRow key={i}>
                    <TableCell className="text-sm text-amber-900">{formatDate(entry.date)}</TableCell>
                    <TableCell className={`font-semibold ${entry.score >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      ${entry.score}
                    </TableCell>
                    <TableCell>{resultBadge(entry.result)}</TableCell>
                    <TableCell className="text-amber-800">{entry.boxesOpened}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
