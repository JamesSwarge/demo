import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'react-icons/fi';

const StatCard = ({ id, value, label, icon }) => {
  const IconComponent = Icons[icon];

  return (
    <motion.div 
      className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm border border-gray-100"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: id * 0.1 }}
    >
      <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
        {IconComponent && <IconComponent className="text-secondary text-2xl" />}
      </div>
      <span className="text-3xl font-bold text-gray-900 mb-1">{value}</span>
      <span className="text-sm text-gray-500 uppercase tracking-wider text-center">{label}</span>
    </motion.div>
  );
};

export default StatCard;
