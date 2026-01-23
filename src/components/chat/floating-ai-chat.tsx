import { HUInspectorService } from '@/service/huInspector.service';
import { CloseOutlined, CommentOutlined, RobotOutlined, SendOutlined } from '@ant-design/icons';
import { Avatar, Button, Drawer, FloatButton, Input, Space } from 'antd';
import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';

const { TextArea } = Input;

interface Message {
    id: string;
    content: string;
    sender: 'user' | 'ai';
    timestamp: Date;
}

const TypingIndicator = () => {
    return (
        <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
            <span>Escribiendo</span>
            <div style={{ display: 'flex', gap: '2px' }}>
                <span style={{ 
                    animation: 'typing-dot 1.4s infinite',
                    animationDelay: '0s'
                }}>.</span>
                <span style={{ 
                    animation: 'typing-dot 1.4s infinite',
                    animationDelay: '0.2s'
                }}>.</span>
                <span style={{ 
                    animation: 'typing-dot 1.4s infinite',
                    animationDelay: '0.4s'
                }}>.</span>
            </div>
            <style>{`
                @keyframes typing-dot {
                    0%, 60%, 100% {
                        opacity: 0.3;
                        transform: translateY(0);
                    }
                    30% {
                        opacity: 1;
                        transform: translateY(-4px);
                    }
                }
            `}</style>
        </div>
    );
};



export default function FloatingAIChat({ resultAnalysis, huContent }: { resultAnalysis: string, huContent: string }) {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            content: '¡Hola! Soy Hu Inspector. ¿En qué puedo ayudarte hoy?',
            sender: 'ai',
            timestamp: new Date()
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, loading]);

    const handleSendMessage = async () => {
        if (!inputValue.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            content: inputValue,
            sender: 'user',
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setLoading(true);

        const response = await HUInspectorService.generateContentHU(inputValue, resultAnalysis, huContent);

        const aiMessage: Message = {
            id: (Date.now() + 1).toString(),
            content: response,
            sender: 'ai',
            timestamp: new Date()
        };
        setMessages(prev => [...prev, aiMessage]);
        setLoading(false);
    };

    return (
        <>
            <FloatButton
                icon={<CommentOutlined />}
                style={{ right: 24, bottom: 24, backgroundColor: '#000000', color: '#ffffff' }}
                onClick={() => setOpen(true)}
                tooltip="Chat con IA"
            />

            <Drawer
                title={
                    <Space>
                        <RobotOutlined style={{ fontSize: '20px', color: '#000000' }} />
                        <span>Agente HU Inspector</span>
                    </Space>
                }
                placement="right"
                width={400}
                onClose={() => setOpen(false)}
                open={open}
                closeIcon={<CloseOutlined />}
                styles={{
                    body: { padding: 0, display: 'flex', flexDirection: 'column', height: '100%' }
                }}
            >
                <div style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                }}>
                    {messages.map((message) => (
                        <div
                            key={message.id}
                            style={{
                                display: 'flex',
                                justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start',
                                gap: '8px',
                                alignItems: 'flex-start'
                            }}
                        >
                            {message.sender === 'ai' && (
                                <Avatar
                                    icon={<RobotOutlined />}
                                    style={{ backgroundColor: '#000000', flexShrink: 0 }}
                                />
                            )}
                            <div
                                style={{
                                    maxWidth: '70%',
                                    padding: '8px 12px',
                                    borderRadius: '8px',
                                    backgroundColor: message.sender === 'user' ? '#000000' : '#f5f5f5',
                                    color: message.sender === 'user' ? '#ffffff' : '#000000'
                                }}
                            >
                                <ReactMarkdown>{message.content}</ReactMarkdown>
                                <div style={{
                                    fontSize: '11px',
                                    marginTop: '4px',
                                    opacity: 0.7
                                }}>
                                    {message.timestamp.toLocaleTimeString('es-ES', {
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </div>
                            </div>
                            {message.sender === 'user' && (
                                <Avatar
                                    style={{ backgroundColor: '#ffffff', color: '#000000', border: '1px solid #000000', flexShrink: 0 }}
                                >
                                    U
                                </Avatar>
                            )}
                        </div>
                    ))}
                    {loading && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Avatar
                                icon={<RobotOutlined />}
                                style={{ backgroundColor: '#000000' }}
                            />
                            <div style={{
                                padding: '8px 12px',
                                borderRadius: '8px',
                                backgroundColor: '#f5f5f5'
                            }}>
                                <TypingIndicator />
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div style={{
                    padding: '16px',
                    borderTop: '1px solid #f0f0f0',
                    backgroundColor: 'white'
                }}>
                    <Space.Compact style={{ width: '100%' }}>
                        <TextArea
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onPressEnter={(e) => {
                                if (!e.shiftKey) {
                                    e.preventDefault();
                                    handleSendMessage();
                                }
                            }}
                            placeholder="Escribe tu mensaje..."
                            autoSize={{ minRows: 1, maxRows: 4 }}
                            disabled={loading}
                        />
                        <Button
                            style={{ backgroundColor: '#000000', color: '#ffffff', borderColor: '#000000' }}
                            icon={<SendOutlined />}
                            onClick={handleSendMessage}
                            loading={loading}
                            disabled={!inputValue.trim()}
                        >
                            Enviar
                        </Button>
                    </Space.Compact>
                </div>
            </Drawer>
        </>
    );
}
