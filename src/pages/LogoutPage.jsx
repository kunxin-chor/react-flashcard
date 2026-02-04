import React, { useEffect } from "react";
import { Redirect } from "wouter";
import { useAuth } from "../atoms/AuthAtom";

export default function LogoutPage() {
    const { logout } = useAuth();

    useEffect(() => {
        logout();
    }, [logout]);

    return <Redirect to="/login" />
}