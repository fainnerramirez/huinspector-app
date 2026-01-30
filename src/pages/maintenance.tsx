import { Clock, Wrench } from 'lucide-react';
import { motion } from 'motion/react';

export default function MaintenancePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4">
      {/* Fondo animado */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            top: '10%',
            right: '10%',
          }}
        />
        <motion.div
          className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            bottom: '10%',
            left: '10%',
          }}
        />
      </div>

      {/* Contenido */}
      <motion.div
        className="relative z-10 text-center max-w-md"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Icono animado */}
        <motion.div
          className="mb-8 flex justify-center"
          animate={{ rotate: [0, -5, 5, -5, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full blur-lg opacity-75" />
            <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-full">
              <Wrench className="w-12 h-12 text-purple-400" />
            </div>
          </div>
        </motion.div>

        {/* Título */}
        <motion.h1
          className="text-4xl md:text-5xl font-bold text-white mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          En Mantenimiento
        </motion.h1>

        {/* Descripción */}
        <motion.p
          className="text-lg text-gray-300 mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Estamos trabajando para mejorar tu experiencia. Volveremos pronto con una plataforma aún mejor.
        </motion.p>

        {/* Información de estado */}
        <motion.div
          className="space-y-4 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 text-gray-300">
            <Clock className="w-5 h-5 text-blue-400" />
            <span>Estimado de regreso: Pronto</span>
          </div>
        </motion.div>

        {/* Indicador de progreso animado */}
        <motion.div
          className="w-full bg-gray-700 rounded-full h-1 overflow-hidden mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500"
            animate={{ x: ['-100%', '100%'] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.div>

        {/* Contacto */}
        <motion.div
          className="text-sm text-gray-400 border-t border-gray-700 pt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <p>¿Preguntas? Contácta a Avianca evolutivos</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
