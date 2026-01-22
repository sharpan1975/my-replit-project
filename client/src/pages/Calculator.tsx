import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { Calculator as CalcIcon, RefreshCw, DollarSign, TrendingUp, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";

export default function Calculator() {
  const [costPrice, setCostPrice] = useState(20);
  const [quantity, setQuantity] = useState(1000);
  const [logistics, setLogistics] = useState(5000);
  const [customs, setCustoms] = useState(2000);
  const [sellingPrice, setSellingPrice] = useState(35);
  
  const [totalCost, setTotalCost] = useState(0);
  const [revenue, setRevenue] = useState(0);
  const [profit, setProfit] = useState(0);
  const [margin, setMargin] = useState(0);

  useEffect(() => {
    const calculatedCost = (costPrice * quantity) + logistics + customs;
    const calculatedRevenue = sellingPrice * quantity;
    const calculatedProfit = calculatedRevenue - calculatedCost;
    const calculatedMargin = (calculatedProfit / calculatedRevenue) * 100;

    setTotalCost(calculatedCost);
    setRevenue(calculatedRevenue);
    setProfit(calculatedProfit);
    setMargin(calculatedMargin);
  }, [costPrice, quantity, logistics, customs, sellingPrice]);

  return (
    <Layout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Profit Calculator</h1>
          <p className="text-muted-foreground">Simulate export scenarios and calculate margins.</p>
        </div>
        <Button variant="outline" onClick={() => {
            setCostPrice(20);
            setQuantity(1000);
            setLogistics(5000);
            setCustoms(2000);
            setSellingPrice(35);
        }}>
          <RefreshCw className="mr-2 h-4 w-4" /> Reset
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Input Section */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Deal Parameters</CardTitle>
            <CardDescription>Enter your costs and expected selling price.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Product</Label>
                <Select defaultValue="onion">
                  <SelectTrigger>
                    <SelectValue placeholder="Select Product" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="onion">Red Onion</SelectItem>
                    <SelectItem value="rice">Basmati Rice</SelectItem>
                    <SelectItem value="mango">Alphonso Mango</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Unit</Label>
                <Select defaultValue="kg">
                  <SelectTrigger>
                    <SelectValue placeholder="Select Unit" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="kg">Kilogram (kg)</SelectItem>
                    <SelectItem value="ton">Ton</SelectItem>
                    <SelectItem value="box">Box</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Separator />

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label>Buying Price (Per Unit)</Label>
                <div className="relative">
                   <span className="absolute left-3 top-2.5 text-muted-foreground">₹</span>
                   <Input type="number" className="pl-8" value={costPrice} onChange={(e) => setCostPrice(Number(e.target.value))} />
                </div>
                <p className="text-xs text-muted-foreground">Current Market Avg: ₹22</p>
              </div>
              <div className="space-y-3">
                <Label>Export Quantity</Label>
                <Input type="number" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label>Logistics Cost (Total)</Label>
                <div className="relative">
                   <span className="absolute left-3 top-2.5 text-muted-foreground">₹</span>
                   <Input type="number" className="pl-8" value={logistics} onChange={(e) => setLogistics(Number(e.target.value))} />
                </div>
              </div>
              <div className="space-y-3">
                <Label>Customs & Misc (Total)</Label>
                <div className="relative">
                   <span className="absolute left-3 top-2.5 text-muted-foreground">₹</span>
                   <Input type="number" className="pl-8" value={customs} onChange={(e) => setCustoms(Number(e.target.value))} />
                </div>
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
               <div className="flex justify-between">
                  <Label>Expected Selling Price (Per Unit)</Label>
                  <span className="font-bold text-primary">₹{sellingPrice}</span>
               </div>
               <Slider 
                  min={costPrice} 
                  max={costPrice * 4} 
                  step={1} 
                  value={[sellingPrice]} 
                  onValueChange={(vals) => setSellingPrice(vals[0])} 
               />
               <p className="text-xs text-muted-foreground flex items-center gap-1">
                 <AlertCircle className="h-3 w-3" /> Dubai Market Range: ₹30 - ₹45
               </p>
            </div>
          </CardContent>
        </Card>

        {/* Results Section */}
        <div className="space-y-6">
          <Card className={`border-2 ${profit > 0 ? 'border-green-100 bg-green-50/30' : 'border-red-100 bg-red-50/30'}`}>
            <CardHeader>
              <CardTitle>Projected Profit</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-border/50">
                 <span className="text-muted-foreground">Total Revenue</span>
                 <span className="font-medium">₹{revenue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-border/50">
                 <span className="text-muted-foreground">Total Cost</span>
                 <span className="font-medium text-red-600">- ₹{totalCost.toLocaleString()}</span>
              </div>
              
              <div className="pt-2">
                 <div className="flex justify-between items-end">
                    <span className="font-bold text-lg">Net Profit</span>
                    <span className={`font-display font-bold text-3xl ${profit > 0 ? 'text-green-600' : 'text-red-600'}`}>
                       ₹{profit.toLocaleString()}
                    </span>
                 </div>
                 <div className="flex justify-end mt-1">
                    <Badge variant={margin > 20 ? "default" : margin > 0 ? "secondary" : "destructive"}>
                       {margin.toFixed(1)}% Margin
                    </Badge>
                 </div>
              </div>
            </CardContent>
            <CardFooter>
               <Button className="w-full" disabled={profit <= 0}>
                  <DollarSign className="mr-2 h-4 w-4" /> Save as Quote
               </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
               <CardTitle className="text-sm font-medium">AI Insight</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="flex gap-3">
                  <div className="bg-primary/10 p-2 rounded-full h-fit">
                     <TrendingUp className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                     Based on current trends, if you wait <strong>2 weeks</strong>, the Dubai selling price for Red Onion is expected to rise by <strong>₹4/kg</strong>, increasing your profit by <strong>₹4,000</strong>.
                  </p>
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}