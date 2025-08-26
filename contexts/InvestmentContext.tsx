import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Transaction {
  id: string;
  type: 'buy' | 'sell' | 'auto-invest';
  amount: number;
  quantity: number;
  price: number;
  metal: 'gold' | 'silver';
  date: string;
}

interface AutoInvestPlan {
  id: string;
  amount: number;
  frequency: 'daily' | 'weekly' | 'monthly';
  metal: 'gold' | 'silver';
  isActive: boolean;
  nextDate: string;
}

interface Portfolio {
  goldQuantity: number;
  silverQuantity: number;
  totalValue: number;
}

interface InvestmentContextType {
  portfolio: Portfolio;
  transactions: Transaction[];
  autoInvestPlans: AutoInvestPlan[];
  goldPrice: number;
  silverPrice: number;
  priceChange: { gold: number; silver: number };
  buyGold: (amount: number) => Promise<boolean>;
  buySilver: (amount: number) => Promise<boolean>;
  createAutoInvestPlan: (plan: Omit<AutoInvestPlan, 'id'>) => Promise<void>;
  toggleAutoInvestPlan: (id: string) => Promise<void>;
  updatePrices: () => void;
}

const InvestmentContext = createContext<InvestmentContextType | undefined>(undefined);

export const useInvestment = () => {
  const context = useContext(InvestmentContext);
  if (!context) {
    throw new Error('useInvestment must be used within an InvestmentProvider');
  }
  return context;
};

interface InvestmentProviderProps {
  children: ReactNode;
}

export const InvestmentProvider: React.FC<InvestmentProviderProps> = ({ children }) => {
  const [portfolio, setPortfolio] = useState<Portfolio>({
    goldQuantity: 0,
    silverQuantity: 0,
    totalValue: 0,
  });
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [autoInvestPlans, setAutoInvestPlans] = useState<AutoInvestPlan[]>([]);
  const [goldPrice, setGoldPrice] = useState(5500); // Mock price per gram in INR
  const [silverPrice, setSilverPrice] = useState(75); // Mock price per gram in INR
  const [priceChange, setPriceChange] = useState({ gold: 2.5, silver: -1.2 });

  useEffect(() => {
    loadData();
    const priceInterval = setInterval(updatePrices, 5000);
    return () => clearInterval(priceInterval);
  }, []);

  const loadData = async () => {
    try {
      const portfolioData = await AsyncStorage.getItem('portfolio');
      const transactionsData = await AsyncStorage.getItem('transactions');
      const plansData = await AsyncStorage.getItem('autoInvestPlans');

      if (portfolioData) setPortfolio(JSON.parse(portfolioData));
      if (transactionsData) setTransactions(JSON.parse(transactionsData));
      if (plansData) setAutoInvestPlans(JSON.parse(plansData));
    } catch (error) {
      console.error('Error loading investment data:', error);
    }
  };

  const saveData = async (key: string, data: any) => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error(`Error saving ${key}:`, error);
    }
  };

  const updatePrices = () => {
    // Simulate real-time price updates
    setGoldPrice(prev => {
      const change = (Math.random() - 0.5) * 10;
      return Math.max(prev + change, 5000);
    });
    setSilverPrice(prev => {
      const change = (Math.random() - 0.5) * 2;
      return Math.max(prev + change, 50);
    });
    setPriceChange({
      gold: (Math.random() - 0.5) * 5,
      silver: (Math.random() - 0.5) * 3,
    });
  };

  const buyGold = async (amount: number): Promise<boolean> => {
    try {
      const quantity = amount / goldPrice;
      const transaction: Transaction = {
        id: Date.now().toString(),
        type: 'buy',
        amount,
        quantity,
        price: goldPrice,
        metal: 'gold',
        date: new Date().toISOString(),
      };

      const newTransactions = [transaction, ...transactions];
      const newPortfolio = {
        ...portfolio,
        goldQuantity: portfolio.goldQuantity + quantity,
        totalValue: portfolio.totalValue + amount,
      };

      setTransactions(newTransactions);
      setPortfolio(newPortfolio);
      
      await saveData('transactions', newTransactions);
      await saveData('portfolio', newPortfolio);
      
      return true;
    } catch (error) {
      console.error('Error buying gold:', error);
      return false;
    }
  };

  const buySilver = async (amount: number): Promise<boolean> => {
    try {
      const quantity = amount / silverPrice;
      const transaction: Transaction = {
        id: Date.now().toString(),
        type: 'buy',
        amount,
        quantity,
        price: silverPrice,
        metal: 'silver',
        date: new Date().toISOString(),
      };

      const newTransactions = [transaction, ...transactions];
      const newPortfolio = {
        ...portfolio,
        silverQuantity: portfolio.silverQuantity + quantity,
        totalValue: portfolio.totalValue + amount,
      };

      setTransactions(newTransactions);
      setPortfolio(newPortfolio);
      
      await saveData('transactions', newTransactions);
      await saveData('portfolio', newPortfolio);
      
      return true;
    } catch (error) {
      console.error('Error buying silver:', error);
      return false;
    }
  };

  const createAutoInvestPlan = async (plan: Omit<AutoInvestPlan, 'id'>) => {
    try {
      const newPlan: AutoInvestPlan = {
        ...plan,
        id: Date.now().toString(),
      };
      
      const newPlans = [...autoInvestPlans, newPlan];
      setAutoInvestPlans(newPlans);
      await saveData('autoInvestPlans', newPlans);
    } catch (error) {
      console.error('Error creating auto-invest plan:', error);
    }
  };

  const toggleAutoInvestPlan = async (id: string) => {
    try {
      const newPlans = autoInvestPlans.map(plan =>
        plan.id === id ? { ...plan, isActive: !plan.isActive } : plan
      );
      setAutoInvestPlans(newPlans);
      await saveData('autoInvestPlans', newPlans);
    } catch (error) {
      console.error('Error toggling auto-invest plan:', error);
    }
  };

  return (
    <InvestmentContext.Provider
      value={{
        portfolio,
        transactions,
        autoInvestPlans,
        goldPrice,
        silverPrice,
        priceChange,
        buyGold,
        buySilver,
        createAutoInvestPlan,
        toggleAutoInvestPlan,
        updatePrices,
      }}
    >
      {children}
    </InvestmentContext.Provider>
  );
};