import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader } from "../ui/card";

export interface CardResultItemProps {
    content: string,
    category: 'data' | 'ux' | 'technique',
    priority: 'high' | 'medium' | 'low'
}

interface CardResultProps {
    data: {
        title: string,
        items: CardResultItemProps[]
    }[]
}

function CardResultItem(item: CardResultItemProps) {
    return (
        <div className="border border-gray-200 rounded-lg p-2">
            <div className="text-left">
                {item.content}
            </div>
            <div className="flex justify-start items-center gap-2 pt-1">
                <Badge variant="default">{item.priority}</Badge>
                <Badge variant="outline">{item.category}</Badge>
            </div>
        </div>
    )
}

export default function CardResult({ data }: CardResultProps) {
    const isLastCard = (idx: number) => idx === data.length - 1;

    return (
        <div className="grid grid-cols-2 gap-3 w-full p-4 md:p-6">
            {
                data.map((find, idx) => (
                    <Card 
                        key={idx}
                        className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${isLastCard(idx) ? 'col-span-2' : ''}`}
                        style={{
                            animationDelay: `${idx * 100}ms`
                        }}
                    >
                        <CardHeader>
                            {find.title}
                        </CardHeader>
                        <CardContent className="flex flex-col gap-2">
                            {
                                find.items.map(item => (
                                    <CardResultItem {...item} />
                                ))
                            }
                        </CardContent>
                    </Card>
                ))
            }
        </div>
    )
}