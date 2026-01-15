import { cn } from "@/lib/utils";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader } from "../ui/card";

export interface CardResultItemProps {
    content: string,
    category: 'data' | 'ux' | 'technique',
    priority: 'high' | 'medium' | 'low'
}

interface CardResultProps {
    title: string,
    items: CardResultItemProps[]
}

function CardResultItem(item: CardResultItemProps) {
    return (
        <Card>
            <CardContent>
                <div className={cn("p-2 border-blue-500 borde-b-2 text-left")}>
                    {item.content}
                </div>
                <div className={cn("flex justify-start items-center gap-2 p-1")}>
                    <Badge variant={"default"}>
                        {item.priority}
                    </Badge>
                    <Badge variant={"outline"}>
                        {item.category}
                    </Badge>
                </div>
            </CardContent>
        </Card>
    )
}

export default function CardResult({ title, items }: CardResultProps) {
    return (
        <Card>
            <CardHeader>
                {title}
            </CardHeader>
            <CardContent>
                {
                    items.map(item => (
                        <CardResultItem {...item} />
                    ))
                }
            </CardContent>
        </Card>
    )
}