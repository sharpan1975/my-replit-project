import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  ComposedChart, Area, Bar
} from "recharts";
import { TrendingUp, ArrowUpRight, ArrowDownRight, Info } from "lucide-react";

// Mock Forecast Data
const forecastData = [
  { day: 'Day 1', price: 42, predicted: 42, range: [40, 44] },
  { day: 'Day 5', price: 43, predicted: 43.5, range: [41, 46] },
  { day: 'Day 10', price: 45, predicted: 46, range: [43, 49] },
  { day: 'Day 15', price: null, predicted: 48, range: [45, 51] }, // Future
  { day: 'Day 20', price: null, predicted: 52, range: [48, 56] }, // Future
  { day: 'Day 25', price: null, predicted: 50, range: [46, 54] }, // Future
  { day: 'Day 30', price: null, predicted: 55, range: [50, 60] }, // Future
];

export default function Forecast() {
  return (
    <Layout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Demand & Price Forecast</h1>
          <p className="text-muted-foreground">AI-powered 30-day price predictions.</p>
        </div>
        <Badge variant="outline" className="px-3 py-1 border-primary text-primary bg-primary/5">
          Confidence Level: 85%
        </Badge>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Main Chart */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>30-Day Price Prediction: Red Onion (Dubai)</CardTitle>
            <CardDescription>Historical data vs. AI Forecast</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={forecastData}>
                  <defs>
                    <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis axisLine={false} tickLine={false} stroke="hsl(var(--muted-foreground))" fontSize={12} unit="₹" />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="predicted" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    fillOpacity={1} 
                    fill="url(#colorPredicted)" 
                    name="AI Forecast"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="price" 
                    stroke="hsl(var(--foreground))" 
                    strokeWidth={3} 
                    name="Actual Price"
                    dot={{ r: 4, fill: "hsl(var(--foreground))" }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Sidebar Insights */}
        <div className="space-y-6">
           <Card className="bg-primary text-primary-foreground border-none">
             <CardHeader>
               <CardTitle className="text-lg">Export Recommendation</CardTitle>
             </CardHeader>
             <CardContent>
               <div className="text-3xl font-display font-bold mb-2">HIGH DEMAND</div>
               <p className="text-sm opacity-90 mb-4">
                 Expected shortage of Red Onion in Dubai market starting Day 15.
               </p>
               <Badge className="bg-white text-primary hover:bg-white/90">Best Time to Ship: Now</Badge>
             </CardContent>
           </Card>

           <Card>
             <CardHeader>
               <CardTitle className="text-base">Top Rising Commodities</CardTitle>
             </CardHeader>
             <CardContent className="space-y-4">
               {[
                 { name: "Tomato", change: "+12%", trend: "up" },
                 { name: "Ginger", change: "+8%", trend: "up" },
                 { name: "Garlic", change: "-2%", trend: "down" },
               ].map((item, i) => (
                 <div key={i} className="flex justify-between items-center border-b border-border/50 last:border-0 pb-2 last:pb-0">
                   <span className="font-medium text-sm">{item.name}</span>
                   <span className={`text-sm font-bold flex items-center ${item.trend === 'up' ? 'text-green-600' : 'text-red-500'}`}>
                     {item.trend === 'up' ? <ArrowUpRight className="h-3 w-3 mr-1" /> : <ArrowDownRight className="h-3 w-3 mr-1" />}
                     {item.change}
                   </span>
                 </div>
               ))}
             </CardContent>
           </Card>
        </div>
      </div>
    </Layout>
  );
}