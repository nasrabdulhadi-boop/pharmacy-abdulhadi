-- Harden execute grants for supplier invoice return history.
-- PUBLIC and anon must not be able to invoke this SECURITY DEFINER RPC.
REVOKE ALL ON FUNCTION public.admin_supplier_invoice_return_history_v1(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_supplier_invoice_return_history_v1(uuid) TO authenticated, service_role;
