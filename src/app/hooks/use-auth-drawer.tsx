import { createContext, useContext, useState, type ReactNode } from "react";

interface AuthDrawerContextProps {
  isOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
}

const AuthDrawerContext = createContext<AuthDrawerContextProps | undefined>(
  undefined,
);

export const AuthDrawerProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openDrawer = () => {
    setIsOpen(true);
  };
  const closeDrawer = () => {
    setIsOpen(false);
  };

  return (
    <AuthDrawerContext.Provider value={{ isOpen, openDrawer, closeDrawer }}>
      {children}
    </AuthDrawerContext.Provider>
  );
};

export const useAuthDrawer = () => {
  const context = useContext(AuthDrawerContext);
  if (!context) {
    throw new Error("useAuthDrawer must be used within an AuthDrawerProvider");
  }
  return context;
};
