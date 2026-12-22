export default function Button({variant = "primary", size = "md", className = "", children, ...props}) {
    const buttonStyles = {
        base: "font-medium rounded-md cursor-pointer",

        variants: {
            primary: "bg-primary text-white hover:bg-contrast_primary select-none",
            secondary: "bg-contrast_card text-text hover:bg-modal select-none"
        },
        
        sizes: {
            sm: "px-3 py-1 text-sm",
            md: "px-4 py-2 text-sm",
            lg: "px-5 py-3 text-lg",
        }
    }
    const styles = `
        ${buttonStyles.base}
        ${buttonStyles.variants[variant]}
        ${buttonStyles.sizes[size]}
        ${className}
    `
    return (
        <button className={styles}  {...props}> 
            {children}
        </button>
    )
}