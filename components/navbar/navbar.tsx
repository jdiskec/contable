import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { LogOut, Store, ImagePlus } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBoxesStacked } from "@fortawesome/free-solid-svg-icons";
import { faFileInvoiceDollar } from "@fortawesome/free-solid-svg-icons";
import { faAddressBook } from "@fortawesome/free-solid-svg-icons";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import { faTruck } from "@fortawesome/free-solid-svg-icons";
import { faChartLine } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import kipu01 from "@/assets/medusaconta.png";
import medusaware from "@/assets/medusaware.png";
import { usePermisos } from "@/components/admin/permisos/permisos";
import { faUsersGear, faShieldHalved } from "@fortawesome/free-solid-svg-icons";

/**
 * Union type que define todas las secciones navegables de la aplicación.
 */
type View = "inicio" | "facturas" | "clientes" | "inventario" | "compras" | "proveedores" | "reportes" | "configuracion" | "configurar-cuenta" | "permisos";

/**
 * Componente de navegación lateral (Sidebar).
 * Permite al usuario desplazarse por los diferentes módulos del sistema.
 * 
 * @param active - La sección que está actualmente activa en pantalla.
 * @param onNavigate - Función callback para cambiar de sección.
 * @param onLogout - Función callback para cerrar la sesión actual.
 * @param imagenPerfil - URL o base64 de la imagen del usuario logueado.
 */
export function Navbar({
  active,
  onNavigate,
  onLogout,
  imagenPerfil,
}: {
  active: View
  onNavigate: (v: View) => void
  onLogout: () => void
  imagenPerfil: string
}) {
  const { esAdmin } = usePermisos();
  const [appLogo, setAppLogo] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Cargar logo desde almacenamiento local al montar
  useEffect(() => {
    const savedLogo = localStorage.getItem("app_logo_config");
    if (savedLogo) setAppLogo(savedLogo);

    // Escuchar cambios globales (para sincronizar entre pestañas si fuera necesario)
    const handleLogoChange = () => {
      const updated = localStorage.getItem("app_logo_config");
      setAppLogo(updated);
    };
    window.addEventListener("app:logo_refresh", handleLogoChange);
    return () => window.removeEventListener("app:logo_refresh", handleLogoChange);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        localStorage.setItem("app_logo_config", base64);
        setAppLogo(base64);
        window.dispatchEvent(new Event("app:logo_refresh"));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <aside className="w-[260px] h-screen fixed left-0 top-0 border-r-4 border-[#358dff] dark:border-[#358dff] shadow-xl bg-slate-50/90 dark:bg-slate-900/90 flex flex-col p-6 z-50">

      {/* Sección de Logo Dinámico (Control de Admin) */}
      <div className="relative group flex flex-col items-center mb-6">
        <div className="w-24 h-24 bg-white dark:bg-slate-800 rounded-2xl shadow-inner border border-slate-200 dark:border-slate-700 flex items-center justify-center overflow-hidden transition-all group-hover:shadow-lg">
          {appLogo ? (
            <Image src={appLogo} alt="Logo App" width={80} height={80} className="object-contain w-full h-full p-2" />
          ) : (
            <Image src={kipu01} alt="Logo Default" width={60} height={60} className="object-contain opacity-30 grayscale" />
          )}

          {/* Overlay de Carga (Solo Admin) */}
          {esAdmin && (
            <label className="absolute inset-0 bg-blue-600/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 backdrop-blur-[2px] rounded-2xl">
              <ImagePlus className="text-white h-8 w-8 animate-bounce" />
              <span className="text-[10px] text-white font-black mt-1 uppercase tracking-tighter">Cambiar</span>
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleFileChange}
              />
            </label>
          )}
        </div>
      </div>

      <div className="text-xl font-bold mb-8 text-slate-900 dark:text-slate-100 flex items-center gap-2">
        <div className="w-2 h-8 bg-blue-600 rounded-full" />
        Facturación
      </div>

      {/* Menú de Navegación Principal */}
      <nav className="flex flex-col gap-2">
        <Button variant="outline" className="w-full justify-start text-base" onClick={() => onNavigate("inicio")} data-active={active === "inicio"}>
          <Store className="h-4 w-4" />
          Inicio
        </Button>
        <Button variant="outline" className="w-full justify-start text-base" onClick={() => onNavigate("inventario")} data-active={active === "inventario"}>
          <FontAwesomeIcon icon={faBoxesStacked} />
          Inventario
        </Button>
        <Button variant="outline" className="w-full justify-start text-base" onClick={() => onNavigate("facturas")} data-active={active === "facturas"}>
          <FontAwesomeIcon icon={faFileInvoiceDollar} />
          Facturas
        </Button>
        <Button variant="outline" className="w-full justify-start text-base" onClick={() => onNavigate("clientes")} data-active={active === "clientes"}>
          <FontAwesomeIcon icon={faAddressBook} />
          Clientes
        </Button>
        <Button variant="outline" className="w-full justify-start text-base" onClick={() => onNavigate("compras")} data-active={active === "compras"}>
          <FontAwesomeIcon icon={faCartShopping} />
          Compras
        </Button>
        <Button variant="outline" className="w-full justify-start text-base" onClick={() => onNavigate("proveedores")} data-active={active === "proveedores"}>
          <FontAwesomeIcon icon={faTruck} />
          Proveedores
        </Button>
        <Button variant="outline" className="w-full justify-start text-base" onClick={() => onNavigate("reportes")} data-active={active === "reportes"}>
          <FontAwesomeIcon icon={faChartLine} />
          Reportes
        </Button>
        {esAdmin && (
          <>
            <Button
              variant="outline"
              className="w-full justify-start text-base text-indigo-600 border-indigo-200 hover:bg-indigo-50 dark:border-indigo-900/50 dark:hover:bg-indigo-900/20"
              onClick={() => onNavigate("permisos")}
              data-active={active === "permisos"}
            >
              <FontAwesomeIcon icon={faUsersGear} />
              Administrar Empleados
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-base text-blue-600 border-blue-200 hover:bg-blue-50 dark:border-blue-900/50 dark:hover:bg-blue-900/20"
              onClick={() => onNavigate("configuracion")}
              data-active={active === "configuracion"}
            >
              <FontAwesomeIcon icon={faShieldHalved} />
              Panel de Control
            </Button>
          </>
        )}
      </nav>

      {/* Sección Inferior: Usuario y Cerrar Sesión */}
      <div className="mt-auto">
        <div className="flex items-center gap-3 mb-4">
          <Avatar className="h-10 w-10 cursor-pointer" onClick={() => onNavigate("configurar-cuenta")}>
            <AvatarImage src={imagenPerfil} alt="Perfil" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">Usuario</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Session Activa</span>
          </div>
          <Button variant="ghost" size="icon" onClick={onLogout} className="ml-auto text-red-500 hover:text-red-600 hover:bg-red-50">
            <LogOut className="h-5 w-5" />
          </Button>
        </div>

        {/* Branding Inferior */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col items-center gap-3">
          <div className="flex gap-3 items-center">
            <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-lg p-1 shadow-inner border border-slate-200 dark:border-slate-700 flex items-center justify-center">
              <Image src={kipu01} alt="MedusaWare" width={32} height={32} className="object-contain" />
            </div>
            <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-lg p-1 shadow-inner border border-slate-200 dark:border-slate-700 flex items-center justify-center">
              <Image src={medusaware} alt="Team Devs" width={32} height={32} className="object-contain" />
            </div>
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="text-[10px] font-black tracking-[0.15em] text-slate-400 uppercase">MedusaWareContable</span>
            <span className="text-[9px] font-bold tracking-[0.2em] text-blue-500 dark:text-blue-400 mt-1 uppercase">WEB TEAM DEV'S</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
