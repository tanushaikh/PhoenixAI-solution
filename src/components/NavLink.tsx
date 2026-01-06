import { NavLink as RouterNavLink, NavLinkProps } from "react-router-dom";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Sparkles, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavLinkCompatProps extends Omit<NavLinkProps, "className"> {
  className?: string;
  activeClassName?: string;
  pendingClassName?: string;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: string;
  dropdown?: Array<{
    name: string;
    href: string;
    description?: string;
    icon?: React.ComponentType<{ className?: string }>;
  }>;
  showActiveIndicator?: boolean;
}

const NavLink = forwardRef<HTMLAnchorElement, NavLinkCompatProps>(
  ({ 
    className, 
    activeClassName, 
    pendingClassName, 
    icon: Icon,
    badge,
    dropdown,
    showActiveIndicator = true,
    to, 
    children,
    ...props 
  }, ref) => {
    const baseClasses = "relative flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 group";
    
    return (
      <RouterNavLink
        ref={ref}
        to={to}
        className={({ isActive, isPending }) =>
          cn(
            baseClasses,
            className,
            isActive && activeClassName,
            isPending && pendingClassName,
            !isActive && "text-gray-600 hover:text-primary hover:bg-primary/5",
            isActive && "text-primary bg-primary/10 font-semibold",
            dropdown && "pr-8"
          )
        }
        {...props}
      >
        {({ isActive }) => (
          <>
            {/* Active Indicator */}
            {showActiveIndicator && isActive && (
              <motion.div
                layoutId="activeIndicator"
                className="absolute left-0 w-1 h-6 bg-gradient-to-b from-primary to-purple-500 rounded-r-full"
              />
            )}

            {/* Icon */}
            {Icon && (
              <Icon className={cn(
                "w-4 h-4 transition-colors",
                isActive ? "text-primary" : "text-gray-500 group-hover:text-primary"
              )} />
            )}

            {/* Text Content */}
            <span className="whitespace-nowrap font-medium text-sm">
              {children}
            </span>

            {/* Badge */}
            {badge && (
              <span className={cn(
                "px-2 py-0.5 text-xs rounded-full",
                isActive 
                  ? "bg-primary/20 text-primary" 
                  : "bg-gray-100 text-gray-600 group-hover:bg-primary/10 group-hover:text-primary"
              )}>
                {badge}
              </span>
            )}

            {/* Dropdown Arrow */}
            {dropdown && (
              <ChevronDown className={cn(
                "absolute right-2 w-4 h-4 transition-transform duration-200",
                isActive ? "text-primary rotate-180" : "text-gray-400 group-hover:text-primary group-hover:rotate-180"
              )} />
            )}

            {/* Hover Sparkle Effect */}
            {isActive && (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute -top-1 -right-1"
              >
                <Sparkles className="w-3 h-3 text-primary" />
              </motion.div>
            )}
          </>
        )}
      </RouterNavLink>
    );
  },
);

NavLink.displayName = "NavLink";

// Enhanced NavDropdown Component
interface NavDropdownProps {
  items: Array<{
    name: string;
    href: string;
    description?: string;
    icon?: React.ComponentType<{ className?: string }>;
    badge?: string;
    isNew?: boolean;
  }>;
  className?: string;
}

const NavDropdown = ({ items, className }: NavDropdownProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "absolute left-0 top-full mt-2 w-64 rounded-xl bg-white border border-gray-200 shadow-xl overflow-hidden z-50",
        className
      )}
    >
      <div className="p-2">
        {items.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <RouterNavLink
              to={item.href}
              className={({ isActive }) =>
                cn(
                  "flex items-start gap-3 p-3 rounded-lg transition-all group/item",
                  isActive 
                    ? "bg-primary/10 border-l-2 border-primary" 
                    : "hover:bg-gray-50"
                )
              }
            >
              {/* Icon */}
              {item.icon && (
                <div className="mt-0.5">
                  <item.icon className={cn(
                    "w-4 h-4",
                    "text-gray-500 group-hover/item:text-primary"
                  )} />
                </div>
              )}

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-900 group-hover/item:text-primary truncate">
                    {item.name}
                  </span>
                  {item.isNew && (
                    <span className="px-1.5 py-0.5 text-xs rounded-full bg-gradient-to-r from-primary to-purple-500 text-white">
                      NEW
                    </span>
                  )}
                  {item.badge && (
                    <span className="text-xs px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-600">
                      {item.badge}
                    </span>
                  )}
                </div>
                {item.description && (
                  <div className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {item.description}
                  </div>
                )}
              </div>

              {/* Animated Arrow */}
              <motion.div
                initial={{ x: -5, opacity: 0 }}
                whileHover={{ x: 0, opacity: 1 }}
                className="text-gray-400"
              >
                →
              </motion.div>
            </RouterNavLink>
          </motion.div>
        ))}
      </div>

      {/* Gradient Footer */}
      <div className="border-t border-gray-200 bg-gradient-to-r from-primary/5 to-transparent p-3">
        <div className="text-xs text-gray-600 flex items-center gap-2">
          <Sparkles className="w-3 h-3 text-primary" />
          <span>All services include 24/7 AI support</span>
        </div>
      </div>
    </motion.div>
  );
};

// Enhanced NavGroup Component for organized sections
interface NavGroupProps {
  title: string;
  items: Array<{
    name: string;
    href: string;
    icon?: React.ComponentType<{ className?: string }>;
    badge?: string;
  }>;
  className?: string;
}

const NavGroup = ({ title, items, className }: NavGroupProps) => {
  return (
    <div className={cn("space-y-1", className)}>
      <div className="px-3 py-2">
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          {title}
        </h4>
      </div>
      {items.map((item) => (
        <NavLink
          key={item.name}
          to={item.href}
          icon={item.icon}
          className="px-3 py-2 text-sm"
          activeClassName="bg-primary/5 text-primary"
        >
          {item.name}
          {item.badge && (
            <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
              {item.badge}
            </span>
          )}
        </NavLink>
      ))}
    </div>
  );
};

// Floating Notification Component
interface NavNotificationProps {
  message: string;
  type?: 'info' | 'success' | 'warning' | 'premium';
  className?: string;
}

const NavNotification = ({ 
  message, 
  type = 'info', 
  className 
}: NavNotificationProps) => {
  const typeStyles = {
    info: "bg-blue-50 text-blue-700 border-blue-200",
    success: "bg-green-50 text-green-700 border-green-200",
    warning: "bg-amber-50 text-amber-700 border-amber-200",
    premium: "bg-gradient-to-r from-primary/10 to-purple-500/10 text-primary border-primary/20"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "px-4 py-2 rounded-lg border text-sm font-medium flex items-center gap-2",
        typeStyles[type],
        className
      )}
    >
      <Sparkles className="w-4 h-4" />
      {message}
    </motion.div>
  );
};

export { 
  NavLink, 
  NavDropdown, 
  NavGroup, 
  NavNotification 
};