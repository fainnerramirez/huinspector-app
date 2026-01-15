import { AlertCircle, AlertTriangle, HelpCircle, Lightbulb, MessageSquare } from "lucide-react";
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

const titleIcons: { [key: string]: React.ReactNode } = {
    'Vacios': <AlertCircle className="w-5 h-5" />,
    'Ambiguedades': <HelpCircle className="w-5 h-5" />,
    'Recomendaciones': <Lightbulb className="w-5 h-5" />,
    'Riesgos': <AlertTriangle className="w-5 h-5" />,
    'Preguntas claves': <MessageSquare className="w-5 h-5" />
}

const priorityTranslations: { [key: string]: string } = {
    'high': 'Alta',
    'medium': 'Media',
    'low': 'Baja'
}

const categoryTranslations: { [key: string]: string } = {
    'data': 'Datos',
    'ux': 'UX',
    'technique': 'Técnica'
}

function CardResultItem(item: CardResultItemProps) {
    const priorityColor = {
        high: 'bg-red-100 border-red-300',
        medium: 'bg-yellow-100 border-yellow-300',
        low: 'bg-green-100 border-green-300'
    };

    return (
        <div className={`border-l-4 rounded-r-lg p-3 transition-all hover:shadow-md ${priorityColor[item.priority]}`}>
            <div className="text-left text-sm font-medium text-gray-800 mb-2">
                {item.content}
            </div>
            <div className="flex justify-start items-center gap-2 flex-wrap">
                <Badge 
                    variant="default"
                    className={`text-xs font-semibold ${
                        item.priority === 'high' ? 'bg-red-600' :
                        item.priority === 'medium' ? 'bg-yellow-600' :
                        'bg-green-600'
                    }`}
                >
                    {priorityTranslations[item.priority]}
                </Badge>
                <Badge variant="outline" className="text-xs">
                    {categoryTranslations[item.category]}
                </Badge>
            </div>
        </div>
    )
}

export default function CardResult({ data }: CardResultProps) {
    const isLastCard = (idx: number) => idx === data.length - 1;

    return (
        <div className="grid grid-cols-2 gap-4 w-full p-4 md:p-8">
            {
                data.map((find, idx) => (
                    <Card 
                        key={idx}
                        className={`animate-in fade-in slide-in-from-bottom-4 duration-500 shadow-lg hover:shadow-xl transition-shadow border-0 bg-gradient-to-br from-white to-gray-50 ${isLastCard(idx) ? 'col-span-2' : ''}`}
                        style={{
                            animationDelay: `${idx * 100}ms`
                        }}
                    >
                        <CardHeader className="border-b border-gray-100 pb-4">
                            <div className="flex items-center gap-3">
                                <div>
                                    {titleIcons[find.title]}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">
                                    {find.title}
                                </h3>
                            </div>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-3 pt-4">
                            {
                                find.items.map((item, itemIdx) => (
                                    <CardResultItem key={itemIdx} {...item} />
                                ))
                            }
                        </CardContent>
                    </Card>
                ))
            }
        </div>
    )
}