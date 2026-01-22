import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Phone, Mail, FileText, CheckCircle, Clock, Truck, ChevronRight } from "lucide-react";

const DEALS = [
  { 
    id: 1, 
    buyer: "Al-Futtaim Group", 
    location: "Dubai, UAE", 
    status: "Negotiation", 
    value: "₹12,50,000", 
    product: "Basmati Rice (20 Tons)",
    lastContact: "2 hours ago"
  },
  { 
    id: 2, 
    buyer: "Lulu Hypermarket", 
    location: "Abu Dhabi, UAE", 
    status: "Confirmed", 
    value: "₹8,20,000", 
    product: "Alphoso Mango (500 Boxes)",
    lastContact: "Yesterday"
  },
  { 
    id: 3, 
    buyer: "Union Coop", 
    location: "Sharjah, UAE", 
    status: "Shipped", 
    value: "₹4,10,000", 
    product: "Mixed Spices (2 Tons)",
    lastContact: "3 days ago"
  },
  { 
    id: 4, 
    buyer: "Spinneys", 
    location: "Dubai, UAE", 
    status: "Draft", 
    value: "₹15,00,000", 
    product: "Red Onion (40 Tons)",
    lastContact: "1 week ago"
  },
];

const STATUS_COLORS: Record<string, string> = {
  "Negotiation": "bg-yellow-100 text-yellow-800 border-yellow-200",
  "Confirmed": "bg-blue-100 text-blue-800 border-blue-200",
  "Shipped": "bg-green-100 text-green-800 border-green-200",
  "Draft": "bg-gray-100 text-gray-800 border-gray-200",
};

export default function Buyers() {
  return (
    <Layout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Buyer Management</h1>
          <p className="text-muted-foreground">Track negotiations, deals, and buyer relationships.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          + Add New Buyer
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DEALS.map((deal) => (
          <Card key={deal.id} className="hover:shadow-md transition-all cursor-pointer group">
            <CardHeader className="flex flex-row items-start justify-between pb-2">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 border border-border">
                  <AvatarFallback className="bg-primary/10 text-primary font-bold">
                    {deal.buyer.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-base">{deal.buyer}</CardTitle>
                  <CardDescription className="text-xs">{deal.location}</CardDescription>
                </div>
              </div>
              <Badge variant="outline" className={`border-none ${STATUS_COLORS[deal.status]}`}>
                {deal.status}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="bg-muted/50 p-3 rounded-lg space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Product:</span>
                  <span className="font-medium">{deal.product}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Value:</span>
                  <span className="font-bold text-foreground">{deal.value}</span>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 text-xs h-8">
                  <Phone className="mr-2 h-3 w-3" /> Call
                </Button>
                <Button variant="outline" size="sm" className="flex-1 text-xs h-8">
                  <Mail className="mr-2 h-3 w-3" /> Email
                </Button>
              </div>
            </CardContent>
            <CardFooter className="pt-0 border-t border-border/30 mt-3 p-3 bg-muted/20">
              <div className="flex justify-between items-center w-full text-xs text-muted-foreground">
                <span className="flex items-center">
                  <Clock className="h-3 w-3 mr-1" /> {deal.lastContact}
                </span>
                <span className="group-hover:text-primary transition-colors flex items-center font-medium">
                  View Deal <ChevronRight className="h-3 w-3 ml-1" />
                </span>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </Layout>
  );
}