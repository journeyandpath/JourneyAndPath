import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/lib/supabase";
import { Search, SlidersHorizontal, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";

export default function AllDestinations() {
    const [destinations, setDestinations] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [sortBy, setSortBy] = useState("recommended");

    // Filters
    const [priceRange, setPriceRange] = useState([0, 100000]);
    const [selectedDurations, setSelectedDurations] = useState<string[]>([]);
    const [selectedStyles, setSelectedStyles] = useState<string[]>([]);

    useEffect(() => {
        fetchDestinations();
    }, []);

    const fetchDestinations = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('destinations')
            .select('*')
            .eq('is_active', true);

        if (error) {
            console.error(error);
        } else {
            setDestinations(data || []);
        }
        setLoading(false);
    };

    const filterDestinations = () => {
        return destinations.filter(dest => {
            const matchesSearch = dest.name.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesPrice = dest.price >= priceRange[0] && dest.price <= priceRange[1];

            // Duration Logic (Parsing string like "6 Days / 5 Nights")
            const days = parseInt(dest.duration?.split(' ')[0] || '0');
            let matchesDuration = true;
            if (selectedDurations.length > 0) {
                matchesDuration = selectedDurations.some(d => {
                    if (d === 'short') return days < 5;
                    if (d === 'medium') return days >= 5 && days <= 10;
                    if (d === 'long') return days > 10;
                    return false;
                });
            }

            // Style Logic (Assuming travelStyle is in overview jsonb)
            // Need to check if content.overview.travelStyle includes...
            // For simplicity, let's assume filtering by style filters broadly or by strict string match if structure is known.
            // Since travelStyle is free text, we might need robust parsing or just skip strict filtering for MVP.
            // Let's implement partial match if `content->overview->travelStyle` exists.
            let matchesStyle = true;
            if (selectedStyles.length > 0) {
                const style = dest.content?.overview?.travelStyle || "";
                matchesStyle = selectedStyles.some(s => style.toLowerCase().includes(s.toLowerCase()));
            }

            return matchesSearch && matchesPrice && matchesDuration && matchesStyle;
        }).sort((a, b) => {
            if (sortBy === 'price-low') return a.price - b.price;
            if (sortBy === 'price-high') return b.price - a.price;
            if (sortBy === 'newest') return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
            return (a.sort_order || 0) - (b.sort_order || 0); // Recommended
        });
    };

    const filteredDestinations = filterDestinations();

    const FilterContent = () => (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-semibold mb-4">Price Range</h3>
                <Slider
                    defaultValue={[0, 100000]}
                    max={100000}
                    step={1000}
                    value={priceRange}
                    onValueChange={setPriceRange}
                    className="mb-6"
                />
                <div className="flex items-center gap-4">
                    <div className="grid gap-1.5">
                        <label className="text-xs text-muted-foreground">Min</label>
                        <Input
                            type="number"
                            value={priceRange[0]}
                            onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                            className="h-8 w-full"
                        />
                    </div>
                    <div className="grid gap-1.5">
                        <label className="text-xs text-muted-foreground">Max</label>
                        <Input
                            type="number"
                            value={priceRange[1]}
                            onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                            className="h-8 w-full"
                        />
                    </div>
                </div>
            </div>

            <div>
                <h3 className="text-lg font-semibold mb-4">Duration</h3>
                <div className="space-y-4">
                    {['Short (< 5 Days)', 'Medium (5-10 Days)', 'Long (> 10 Days)'].map((label, idx) => {
                        const value = ['short', 'medium', 'long'][idx];
                        return (
                            <div key={value} className="flex items-center space-x-3">
                                <Checkbox
                                    id={value}
                                    checked={selectedDurations.includes(value)}
                                    onCheckedChange={(checked) => {
                                        if (checked) setSelectedDurations([...selectedDurations, value]);
                                        else setSelectedDurations(selectedDurations.filter(d => d !== value));
                                    }}
                                />
                                <label htmlFor={value} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                    {label}
                                </label>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div>
                <h3 className="text-lg font-semibold mb-4">Travel Style</h3>
                <div className="space-y-4">
                    {['Cultural', 'Adventure', 'Leisure', 'Honeymoon', 'Family'].map((style) => (
                        <div key={style} className="flex items-center space-x-3">
                            <Checkbox
                                id={style}
                                checked={selectedStyles.includes(style)}
                                onCheckedChange={(checked) => {
                                    if (checked) setSelectedStyles([...selectedStyles, style]);
                                    else setSelectedStyles(selectedStyles.filter(s => s !== style));
                                }}
                            />
                            <label htmlFor={style} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                {style}
                            </label>
                        </div>
                    ))}
                </div>
            </div>

            <Button
                variant="outline"
                className="w-full mt-4"
                onClick={() => {
                    setPriceRange([0, 100000]);
                    setSelectedDurations([]);
                    setSelectedStyles([]);
                }}
            >
                Reset Filters
            </Button>
        </div>
    );

    return (
        <div className="min-h-screen flex flex-col bg-gray-50 p-4 md:p-6">
            <Header />

            <main className="flex-grow container mx-auto px-0 py-8 mt-12">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div className="">
                        <h1 className="text-3xl font-bold text-[#13110C]">Explore All Destinations</h1>
                        <p className="text-gray-600 mt-1">Discover your next adventure from our curated list of packages.</p>
                    </div>

                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <div className="relative w-full md:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                                placeholder="Search destinations..."
                                className="pl-9 bg-white"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <Select value={sortBy} onValueChange={setSortBy}>
                            <SelectTrigger className="w-[180px] bg-white">
                                <SelectValue placeholder="Sort By" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="recommended">Recommended</SelectItem>
                                <SelectItem value="price-low">Price: Low to High</SelectItem>
                                <SelectItem value="price-high">Price: High to Low</SelectItem>
                                <SelectItem value="newest">Newest First</SelectItem>
                            </SelectContent>
                        </Select>

                        {/* Mobile Filter Sheet */}
                        <div className="lg:hidden">
                            <Sheet>
                                <SheetTrigger asChild>
                                    <Button variant="outline" className="bg-white">
                                        <SlidersHorizontal className="h-4 w-4 mr-2" /> Filters
                                    </Button>
                                </SheetTrigger>
                                <SheetContent side="left">
                                    <SheetHeader>
                                        <SheetTitle>Filters</SheetTitle>
                                        <SheetDescription>Narrow down your perfect trip.</SheetDescription>
                                    </SheetHeader>
                                    <div className="py-4">
                                        <FilterContent />
                                    </div>
                                </SheetContent>
                            </Sheet>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Desktop Sidebar Filters */}
                    <aside className="hidden lg:block space-y-8 bg-white p-6 rounded-xl shadow-sm border h-fit sticky top-24">
                        <FilterContent />
                    </aside>

                    {/* Product Grid */}
                    <div className="lg:col-span-3">
                        {loading ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {[1, 2, 3, 4, 5, 6].map(i => (
                                    <div key={i} className="h-96 bg-gray-200 rounded-xl animate-pulse" />
                                ))}
                            </div>
                        ) : filteredDestinations.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredDestinations.map((destination) => (
                                    <Link
                                        to={`/packages/${destination.slug}`}
                                        key={destination.id}
                                        className="group relative bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 flex flex-col h-full"
                                    >
                                        <div className="relative aspect-[4/3] overflow-hidden">
                                            <img
                                                src={destination.image}
                                                alt={destination.name}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                            />
                                            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-primary">
                                                {destination.duration}
                                            </div>
                                        </div>

                                        <div className="p-5 flex flex-col flex-1">
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className="text-lg font-bold text-[#13110C] group-hover:text-blue-600 transition-colors line-clamp-2">
                                                    {destination.name}
                                                </h3>
                                            </div>

                                            <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                                                {destination.subtitle}
                                            </p>

                                            <div className="mt-auto flex items-end justify-between">
                                                <div>
                                                    <p className="text-xs text-gray-500 mb-1">Starting from</p>
                                                    <p className="text-xl font-bold text-[#13110C]">
                                                        ₹{destination.price?.toLocaleString()}
                                                    </p>
                                                </div>
                                                <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                                                    <ArrowUpRight className="w-5 h-5" />
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 bg-white rounded-xl border">
                                <h3 className="text-xl font-semibold text-gray-900">No destinations found</h3>
                                <p className="text-gray-500 mt-2">Try adjusting your filters or search term.</p>
                                <Button
                                    variant="link"
                                    onClick={() => {
                                        setSearchTerm("");
                                        setPriceRange([0, 100000]);
                                        setSelectedDurations([]);
                                        setSelectedStyles([]);
                                    }}
                                    className="mt-4"
                                >
                                    Clear all filters
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
