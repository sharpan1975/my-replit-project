import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, BarChart, Bar
} from "recharts";
import { ArrowUpRight, ArrowDownRight, TrendingUp, AlertTriangle, IndianRupee, Anchor, ArrowRight } from "lucide-react";

// Mock Data
const priceData = [
  { month: 'Aug 25', dubai: 5100, india: 2450 },
  { month: 'Sep 25', dubai: 5300, india: 2500 },
  { month: 'Oct 25', dubai: 5500, india: 2600 },
  { month: 'Nov 25', dubai: 5200, india: 2550 },
  { month: 'Dec 25', dubai: 5400, india: 2650 },
  { month: 'Jan 26', dubai: 5600, india: 2700 },
];

const profitData = [
  { month: 'Aug 25', profit: 21000 },
  { month: 'Sep 25', profit: 23500 },
  { month: 'Oct 25', profit: 25000 },
  { month: 'Nov 25', profit: 22000 },
  { month: 'Dec 25', profit: 26000 },
  { month: 'Jan 26', profit: 28500 },
];

export default function Dashboard() {
  return (
    <Layout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Overview</h1>
          <p className="text-muted-foreground">Market intelligence and profit tracking.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Download Report</Button>
          <Button className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20">
            <ArrowUpRight className="mr-2 h-4 w-4" /> New Export Deal
          </Button>
        </div>
      </div>

      {/* Alerts Section */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Alert className="border-l-4 border-l-red-500 bg-red-50/50 dark:bg-red-950/20">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertTitle className="text-red-700 dark:text-red-400 font-bold">Price Drop Alert</AlertTitle>
          <AlertDescription className="text-red-600/90 dark:text-red-400/90">
            Onion prices in Dubai dropped by 12% today. Review pending shipments.
          </AlertDescription>
        </Alert>
        <Alert className="border-l-4 border-l-green-500 bg-green-50/50 dark:bg-green-950/20">
          <TrendingUp className="h-4 w-4 text-green-600" />
          <AlertTitle className="text-green-700 dark:text-green-400 font-bold">Opportunity</AlertTitle>
          <AlertDescription className="text-green-600/90 dark:text-green-400/90">
            High demand for Indian Spices in UAE market. Margin potential: 45%.
          </AlertDescription>
        </Alert>
        <Card className="bg-primary text-primary-foreground border-none shadow-xl shadow-primary/20 overflow-hidden relative">
          <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          <CardHeader className="pb-2">
             <CardTitle className="text-lg font-medium opacity-90">Total Profit (June)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold font-display">₹ 4,25,000</div>
            <p className="text-sm opacity-80 mt-1 flex items-center">
              <ArrowUpRight className="h-4 w-4 mr-1" /> +18% from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Charts */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>Market Price Trends (Onion)</CardTitle>
            <CardDescription>
              Comparing India Buying Price vs. Dubai Selling Price
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={priceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis 
                    dataKey="month" 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `₹${value}`} 
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))", 
                      borderColor: "hsl(var(--border))",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" 
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="dubai" 
                    name="Dubai Selling Price" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3} 
                    dot={{ r: 4, fill: "hsl(var(--primary))" }} 
                    activeDot={{ r: 6 }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="india" 
                    name="India Buying Price" 
                    stroke="hsl(var(--muted-foreground))" 
                    strokeWidth={2} 
                    strokeDasharray="5 5"
                    dot={{ r: 4, fill: "hsl(var(--muted-foreground))" }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>Profit Analysis</CardTitle>
            <CardDescription>
              Net profit over the last 6 months
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={profitData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis 
                    dataKey="month" 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <Tooltip 
                    cursor={{fill: 'hsl(var(--muted)/0.2)'}}
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))", 
                      borderColor: "hsl(var(--border))",
                      borderRadius: "8px" 
                    }} 
                  />
                  <Bar 
                    dataKey="profit" 
                    fill="hsl(var(--chart-2))" 
                    radius={[4, 4, 0, 0]} 
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions / Recent Activity */}
      <div className="grid gap-6 md:grid-cols-2">
         <Card>
            <CardHeader>
              <CardTitle>Recent Deals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { buyer: "Al-Futtaim Group", item: "Rice (Basmati)", amount: "₹12,40,000", status: "Shipped", date: "2 days ago" },
                  { buyer: "Dubai Fresh Market", item: "Mango (Alphonso)", amount: "₹8,50,000", status: "Negotiation", date: "Today" },
                  { buyer: "Lulu Hypermarket", item: "Mixed Spices", amount: "₹5,20,000", status: "Confirmed", date: "Yesterday" },
                ].map((deal, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {deal.buyer[0]}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{deal.buyer}</p>
                        <p className="text-xs text-muted-foreground">{deal.item}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-sm">{deal.amount}</p>
                      <Badge variant={deal.status === "Negotiation" ? "secondary" : deal.status === "Shipped" ? "outline" : "default"} className="text-[10px] h-5">
                        {deal.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="ghost" className="w-full mt-4 text-xs">View All Deals <ArrowRight className="ml-1 h-3 w-3" /></Button>
            </CardContent>
         </Card>

         <Card>
            <CardHeader>
              <CardTitle>Recommended Exports</CardTitle>
              <CardDescription>Based on current Dubai vs India margins</CardDescription>
            </CardHeader>
            <CardContent>
               <div className="space-y-4">
                  {[
                    { name: "Green Chilli", margin: "+42%", trend: "up", reason: "Shortage in UAE" },
                    { name: "Pomegranate", margin: "+35%", trend: "up", reason: "High Seasonal Demand" },
                    { name: "Turmeric Powder", margin: "+28%", trend: "stable", reason: "Stable Pricing" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between border-b border-border/50 last:border-0 pb-3 last:pb-0">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.reason}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-green-600 font-bold text-sm block">{item.margin}</span>
                        {item.trend === 'up' && <span className="text-[10px] text-green-600 flex items-center justify-end"><TrendingUp className="h-3 w-3 mr-1"/> Trending</span>}
                      </div>
                    </div>
                  ))}
               </div>
               <Button className="w-full mt-4 bg-chart-2 hover:bg-chart-2/90 text-white">Open Forecast AI</Button>
            </CardContent>
         </Card>
      </div>
    </Layout>
  );
}