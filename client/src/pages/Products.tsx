import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Filter, MoreHorizontal, Leaf, Cherry, Coffee, Sprout } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const CATEGORIES = ["All", "Vegetables", "Fruits", "Spices", "Grains", "Dry Fruits"];

const PRODUCTS = [
  { id: 1, name: "Red Onion", category: "Vegetables", grade: "A", unit: "kg", image: <Leaf className="h-8 w-8 text-green-600" /> },
  { id: 2, name: "Alphonso Mango", category: "Fruits", grade: "Premium", unit: "box", image: <Cherry className="h-8 w-8 text-red-500" /> },
  { id: 3, name: "Basmati Rice", category: "Grains", grade: "Extra Long", unit: "ton", image: <Sprout className="h-8 w-8 text-yellow-600" /> },
  { id: 4, name: "Cardamom", category: "Spices", grade: "A", unit: "kg", image: <Coffee className="h-8 w-8 text-amber-700" /> },
  { id: 5, name: "Tomato", category: "Vegetables", grade: "B", unit: "kg", image: <Leaf className="h-8 w-8 text-red-600" /> },
  { id: 6, name: "Saffron", category: "Spices", grade: "Super Negin", unit: "gram", image: <Sprout className="h-8 w-8 text-red-700" /> },
];

export default function Products() {
  return (
    <Layout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Product Management</h1>
          <p className="text-muted-foreground">Manage your export catalogue and categories.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" /> Add Product
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-card p-4 rounded-lg border shadow-sm">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input type="search" placeholder="Search products..." className="pl-9" />
        </div>
        <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
           {CATEGORIES.map((cat, i) => (
             <Button key={i} variant={i === 0 ? "secondary" : "ghost"} size="sm" className="whitespace-nowrap">
               {cat}
             </Button>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {PRODUCTS.map((product) => (
          <Card key={product.id} className="group hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-start justify-between pb-2">
              <div className="h-12 w-12 rounded-lg bg-muted/50 flex items-center justify-center">
                {product.image}
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-8 w-8 p-0">
                    <span className="sr-only">Open menu</span>
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                  <DropdownMenuItem>Edit Product</DropdownMenuItem>
                  <DropdownMenuItem>View Price History</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardHeader>
            <CardContent>
              <div className="mb-2">
                 <Badge variant="outline" className="mb-2">{product.category}</Badge>
                 <CardTitle className="text-lg">{product.name}</CardTitle>
              </div>
              <div className="text-sm text-muted-foreground space-y-1">
                <div className="flex justify-between">
                  <span>Grade:</span>
                  <span className="font-medium text-foreground">{product.grade}</span>
                </div>
                <div className="flex justify-between">
                  <span>Unit:</span>
                  <span className="font-medium text-foreground">{product.unit}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="pt-0">
              <Button variant="outline" className="w-full text-xs">View Analytics</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </Layout>
  );
}