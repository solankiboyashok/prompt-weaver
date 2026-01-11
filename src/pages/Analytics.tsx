import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { promptStorage } from '@/lib/promptStorage';
import { HistoryEntry } from '@/types/prompt';
import { Button } from '@/components/ui/button';
import { 
  BarChart3, 
  TrendingUp, 
  PieChart, 
  Activity,
  FileText,
  Image,
  File,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Clock,
  Target,
  Zap,
  ArrowUpRight
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart as RechartsPie,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  LineChart,
  Line,
  AreaChart,
  Area,
} from 'recharts';
import { cn } from '@/lib/utils';

export default function Analytics() {
  const [entries, setEntries] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    setEntries(promptStorage.getHistory());
  }, []);

  // Calculate statistics
  const totalRefinements = entries.length;
  const successCount = entries.filter(e => e.status === 'success').length;
  const partialCount = entries.filter(e => e.status === 'partial').length;
  const rejectedCount = entries.filter(e => e.status === 'rejected').length;
  
  const successRate = totalRefinements > 0 
    ? Math.round((successCount / totalRefinements) * 100) 
    : 0;

  const avgConfidence = entries.filter(e => e.status !== 'rejected').length > 0
    ? Math.round(
        entries
          .filter(e => e.status !== 'rejected')
          .reduce((acc, e) => acc + e.refinedPrompt.metadata.confidenceScore, 0) / 
        entries.filter(e => e.status !== 'rejected').length
      )
    : 0;

  // Input type distribution
  const inputTypeData = entries.reduce((acc, entry) => {
    entry.refinedPrompt.metadata.inputTypes.forEach(type => {
      const existing = acc.find(a => a.name === type);
      if (existing) {
        existing.value++;
      } else {
        acc.push({ name: type, value: 1 });
      }
    });
    return acc;
  }, [] as { name: string; value: number }[]);

  // Status distribution
  const statusData = [
    { name: 'Success', value: successCount, color: 'hsl(var(--primary))' },
    { name: 'Partial', value: partialCount, color: 'hsl(var(--accent))' },
    { name: 'Rejected', value: rejectedCount, color: 'hsl(var(--destructive))' },
  ].filter(d => d.value > 0);

  // Daily activity (last 7 days)
  const dailyActivity = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    const dayStr = date.toLocaleDateString('en-US', { weekday: 'short' });
    const count = entries.filter(e => {
      const entryDate = new Date(e.refinedPrompt.createdAt);
      return entryDate.toDateString() === date.toDateString();
    }).length;
    return { day: dayStr, refinements: count };
  });

  // Confidence distribution
  const confidenceRanges = [
    { range: '0-25%', count: 0 },
    { range: '26-50%', count: 0 },
    { range: '51-75%', count: 0 },
    { range: '76-100%', count: 0 },
  ];

  entries.filter(e => e.status !== 'rejected').forEach(entry => {
    const score = entry.refinedPrompt.metadata.confidenceScore;
    if (score <= 25) confidenceRanges[0].count++;
    else if (score <= 50) confidenceRanges[1].count++;
    else if (score <= 75) confidenceRanges[2].count++;
    else confidenceRanges[3].count++;
  });

  // Top issues
  const missingInfoFrequency = entries.reduce((acc, entry) => {
    entry.refinedPrompt.metadata.missingInformation.forEach(info => {
      acc[info] = (acc[info] || 0) + 1;
    });
    return acc;
  }, {} as Record<string, number>);

  const topMissingInfo = Object.entries(missingInfoFrequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const PIE_COLORS = ['hsl(var(--primary))', 'hsl(var(--accent))', 'hsl(var(--chart-3))'];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
                <BarChart3 className="w-8 h-8 text-primary" />
                Analytics Dashboard
              </h1>
              <p className="text-muted-foreground mt-1">
                Insights into your prompt refinement patterns
              </p>
            </div>
            
            <Button asChild>
              <Link to="/">
                <Zap className="w-4 h-4" />
                New Refinement
              </Link>
            </Button>
          </div>

          {entries.length === 0 ? (
            <div className="glass-card p-12 text-center">
              <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h2 className="text-xl font-semibold text-foreground mb-2">No Data Yet</h2>
              <p className="text-muted-foreground mb-6">
                Start refining prompts to see analytics
              </p>
              <Button asChild>
                <Link to="/">Start Refining</Link>
              </Button>
            </div>
          ) : (
            <>
              {/* Key Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <MetricCard
                  icon={Activity}
                  label="Total Refinements"
                  value={totalRefinements}
                  trend={entries.length > 1 ? "+active" : undefined}
                />
                <MetricCard
                  icon={Target}
                  label="Success Rate"
                  value={`${successRate}%`}
                  color={successRate >= 70 ? 'primary' : successRate >= 50 ? 'accent' : 'destructive'}
                />
                <MetricCard
                  icon={TrendingUp}
                  label="Avg Confidence"
                  value={`${avgConfidence}%`}
                  color={avgConfidence >= 70 ? 'primary' : avgConfidence >= 50 ? 'accent' : 'destructive'}
                />
                <MetricCard
                  icon={Clock}
                  label="This Week"
                  value={dailyActivity.reduce((acc, d) => acc + d.refinements, 0)}
                />
              </div>

              {/* Charts Row 1 */}
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {/* Status Distribution */}
                <div className="glass-card p-6">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-primary" />
                    Status Distribution
                  </h3>
                  <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsPie>
                        <Pie
                          data={statusData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={90}
                          paddingAngle={5}
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}`}
                        >
                          {statusData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ 
                            background: 'hsl(var(--card))', 
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px'
                          }}
                        />
                      </RechartsPie>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-center gap-6 mt-4">
                    {statusData.map((status, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: status.color }} />
                        <span className="text-sm text-muted-foreground">{status.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Input Types */}
                <div className="glass-card p-6">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" />
                    Input Type Usage
                  </h3>
                  <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsPie>
                        <Pie
                          data={inputTypeData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={90}
                          paddingAngle={5}
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}`}
                        >
                          {inputTypeData.map((_, index) => (
                            <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ 
                            background: 'hsl(var(--card))', 
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px'
                          }}
                        />
                      </RechartsPie>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-center gap-6 mt-4">
                    <InputTypeBadge type="text" count={inputTypeData.find(d => d.name === 'text')?.value || 0} />
                    <InputTypeBadge type="image" count={inputTypeData.find(d => d.name === 'image')?.value || 0} />
                    <InputTypeBadge type="document" count={inputTypeData.find(d => d.name === 'document')?.value || 0} />
                  </div>
                </div>
              </div>

              {/* Charts Row 2 */}
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {/* Daily Activity */}
                <div className="glass-card p-6">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-primary" />
                    Weekly Activity
                  </h3>
                  <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={dailyActivity}>
                        <defs>
                          <linearGradient id="colorRefinements" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <XAxis 
                          dataKey="day" 
                          stroke="hsl(var(--muted-foreground))" 
                          fontSize={12}
                        />
                        <YAxis 
                          stroke="hsl(var(--muted-foreground))" 
                          fontSize={12}
                          allowDecimals={false}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            background: 'hsl(var(--card))', 
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px'
                          }}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="refinements" 
                          stroke="hsl(var(--primary))" 
                          fillOpacity={1} 
                          fill="url(#colorRefinements)" 
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Confidence Distribution */}
                <div className="glass-card p-6">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Confidence Distribution
                  </h3>
                  <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={confidenceRanges}>
                        <XAxis 
                          dataKey="range" 
                          stroke="hsl(var(--muted-foreground))" 
                          fontSize={12}
                        />
                        <YAxis 
                          stroke="hsl(var(--muted-foreground))" 
                          fontSize={12}
                          allowDecimals={false}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            background: 'hsl(var(--card))', 
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px'
                          }}
                        />
                        <Bar 
                          dataKey="count" 
                          fill="hsl(var(--primary))" 
                          radius={[4, 4, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Common Issues */}
              {topMissingInfo.length > 0 && (
                <div className="glass-card p-6">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-destructive" />
                    Common Missing Information
                  </h3>
                  <div className="space-y-3">
                    {topMissingInfo.map(([info, count], i) => (
                      <div key={i} className="flex items-center gap-4">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm text-foreground">{info}</span>
                            <span className="text-xs text-muted-foreground">{count} occurrences</span>
                          </div>
                          <div className="h-2 rounded-full bg-secondary overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-destructive/70 to-destructive rounded-full transition-all duration-500"
                              style={{ width: `${(count / totalRefinements) * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recent Activity Summary */}
              <div className="glass-card p-6 mt-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    Recent Refinements
                  </h3>
                  <Button variant="ghost" size="sm" asChild>
                    <Link to="/history">
                      View All
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
                <div className="space-y-3">
                  {entries.slice(0, 5).map((entry, i) => (
                    <Link 
                      key={entry.id} 
                      to={`/result/${entry.id}`}
                      className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        {entry.status === 'success' && <CheckCircle2 className="w-4 h-4 text-primary" />}
                        {entry.status === 'partial' && <AlertTriangle className="w-4 h-4 text-accent" />}
                        {entry.status === 'rejected' && <AlertCircle className="w-4 h-4 text-destructive" />}
                        <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                          {entry.refinedPrompt.productIntent.title || 'Untitled'}
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-xs text-muted-foreground">
                          {entry.status !== 'rejected' && `${entry.refinedPrompt.metadata.confidenceScore}%`}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(entry.refinedPrompt.createdAt).toLocaleDateString()}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function MetricCard({ 
  icon: Icon, 
  label, 
  value, 
  trend, 
  color = 'default' 
}: { 
  icon: any; 
  label: string; 
  value: string | number; 
  trend?: string;
  color?: string;
}) {
  const colorClasses = {
    default: 'text-foreground',
    primary: 'text-primary',
    accent: 'text-accent',
    destructive: 'text-destructive',
  };

  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        {trend && (
          <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">
            {trend}
          </span>
        )}
      </div>
      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">{label}</p>
      <p className={cn("text-2xl font-bold", colorClasses[color as keyof typeof colorClasses] || colorClasses.default)}>
        {value}
      </p>
    </div>
  );
}

function InputTypeBadge({ type, count }: { type: string; count: number }) {
  const icons = {
    text: FileText,
    image: Image,
    document: File,
  };
  const Icon = icons[type as keyof typeof icons] || FileText;

  return (
    <div className="flex items-center gap-2">
      <Icon className="w-4 h-4 text-primary" />
      <span className="text-sm text-muted-foreground capitalize">{type}: {count}</span>
    </div>
  );
}
