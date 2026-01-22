import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, AlertTriangle, Loader2, Save, Globe, MapPin } from "lucide-react";
import * as React from "react";
import { useToast } from "@/hooks/use-toast";

// Mock extracted data
const MOCK_EXTRACTED_DATA = [
  { id: 1, product: "Onion (Red)", market: "Dubai", price: 4800, unit: "ton", confidence: "High", date: "2026-01-20" },
  { id: 2, product: "Tomato", market: "Dubai", price: 3600, unit: "ton", confidence: "High", date: "2026-01-22" },
  { id: 3, product: "Basmati Rice", market: "India", price: 98, unit: "kg", confidence: "High", date: "2026-01-15" },
  { id: 4, product: "Mango (Alphonso)", market: "India", price: 160, unit: "kg", confidence: "Medium", date: "2026-01-18" },
  { id: 5, product: "Garlic", market: "Dubai", price: 10200, unit: "ton", confidence: "High", date: "2026-01-21" },
];

export default function DataIngestion() {
  const [isUploading, setIsUploading] = React.useState(false);
  const [showReview, setShowReview] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      setIsUploading(true);
      setTimeout(() => {
        setIsUploading(false);
        setShowReview(true);
        toast({
          title: "OCR Processing Complete",
          description: `Successfully processed ${files.length} images. Data segregated by market.`,
        });
        if (fileInputRef.current) fileInputRef.current.value = "";
      }, 2500);
    }
  };

  const handleSave = () => {
    toast({
      title: "Data Saved",
      description: "Market prices have been updated in the database.",
    });
    setShowReview(false);
  };

  const dubaiData = MOCK_EXTRACTED_DATA.filter(d => d.market === "Dubai");
  const indiaData = MOCK_EXTRACTED_DATA.filter(d => d.market === "India");

  const PriceTable = ({ data }: { data: typeof MOCK_EXTRACTED_DATA }) => (
    <Table>
      <TableHeader>
        <TableRow className="bg-muted/30">
          <TableHead className="w-[120px]">Date</TableHead>
          <TableHead>Product</TableHead>
          <TableHead>Price</TableHead>
          <TableHead>Unit</TableHead>
          <TableHead>Confidence</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((row) => (
          <TableRow key={row.id} className="hover:bg-muted/20">
            <TableCell className="text-muted-foreground text-xs">{row.date}</TableCell>
            <TableCell className="font-medium">{row.product}</TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">{row.market === 'India' ? '₹' : 'AED'}</span>
                <Input defaultValue={row.price} className="w-24 h-8 text-sm font-bold" />
              </div>
            </TableCell>
            <TableCell className="text-xs uppercase font-semibold text-muted-foreground">{row.unit}</TableCell>
            <TableCell>
              {row.confidence === 'High' && <Badge className="bg-green-100 text-green-800 hover:bg-green-100 border-none text-[10px]">High</Badge>}
              {row.confidence === 'Medium' && <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100 border-none text-[10px]">Medium</Badge>}
              {row.confidence === 'Low' && <Badge className="bg-red-100 text-red-800 hover:bg-red-100 border-none text-[10px]">Verify</Badge>}
            </TableCell>
            <TableCell className="text-right">
               <Button variant="ghost" size="sm" className="text-red-500 h-8 w-8 p-0"><AlertTriangle className="h-4 w-4" /></Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  return (
    <Layout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Data Ingestion (OCR)</h1>
          <p className="text-muted-foreground">Upload market price images for automatic extraction.</p>
        </div>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        multiple
        accept="image/*,.pdf"
      />

      {!showReview ? (
        <Card 
          className="border-dashed border-2 border-primary/20 bg-muted/50 hover:bg-muted/80 transition-colors cursor-pointer" 
          onClick={handleUploadClick}
        >
          <CardContent className="flex flex-col items-center justify-center py-20 text-center">
            {isUploading ? (
              <div className="animate-in fade-in zoom-in duration-300">
                <Loader2 className="h-16 w-16 text-primary animate-spin mb-4 mx-auto" />
                <h3 className="text-xl font-bold">Processing Images...</h3>
                <p className="text-muted-foreground mt-2 italic">Using AI to detect products and markets</p>
              </div>
            ) : (
              <>
                <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <Upload className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold font-display">Scan Market Rates</h3>
                <p className="text-muted-foreground mt-2 max-w-md mx-auto">
                  Upload photos of Dubai or India price boards. Our AI will segregate the markets automatically.
                </p>
                <Button className="mt-6 shadow-lg shadow-primary/20" size="lg" onClick={(e) => {
                  e.stopPropagation();
                  handleUploadClick();
                }}>Select Files</Button>
              </>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
          <Card className="border-primary/10 shadow-xl overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between border-b bg-muted/10">
              <div>
                <CardTitle className="text-xl font-display">Review Extracted Data</CardTitle>
                <CardDescription>Prices have been segregated by market for your review.</CardDescription>
              </div>
              <div className="flex gap-2">
                 <Button variant="outline" size="sm" onClick={() => setShowReview(false)}>Discard</Button>
                 <Button onClick={handleSave} size="sm" className="bg-green-600 hover:bg-green-700 text-white shadow-md shadow-green-600/20">
                    <Save className="mr-2 h-4 w-4" /> Save All Prices
                 </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Tabs defaultValue="dubai" className="w-full">
                <div className="px-6 pt-4 bg-muted/5">
                  <TabsList className="grid w-full grid-cols-2 max-w-[400px]">
                    <TabsTrigger value="dubai" className="flex items-center gap-2">
                      <Globe className="h-4 w-4" /> Dubai Market ({dubaiData.length})
                    </TabsTrigger>
                    <TabsTrigger value="india" className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" /> India Market ({indiaData.length})
                    </TabsTrigger>
                  </TabsList>
                </div>
                
                <TabsContent value="dubai" className="m-0 p-4 pt-0">
                  <div className="rounded-md border mt-4">
                    <PriceTable data={dubaiData} />
                  </div>
                </TabsContent>
                
                <TabsContent value="india" className="m-0 p-4 pt-0">
                  <div className="rounded-md border mt-4">
                    <PriceTable data={indiaData} />
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      )}
    </Layout>
  );
}