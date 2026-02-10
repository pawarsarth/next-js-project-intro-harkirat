import { ReactElement, ReactNode } from "react";

export default function Layout({children}:any)
{

    return(
        <>
        header 
        {children}
        footer 
        </>
    )
}