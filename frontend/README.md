# Galería de Gráficos Responsive – Prueba Técnica

Aplicación web fullstack que muestra una galería de gráficos responsive.  
El frontend consume datos reales desde un backend simple desarrollado en FastAPI.

---

## Stack Tecnológico

### Backend
- Python 3.10+
- FastAPI
- Uvicorn

### Frontend
- React (Vite)
- Tailwind CSS
- Recharts
- JavaScript

---

## Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Git**
- **Python 3.10 o superior**
- **Node.js 18 o superior**
- **npm** (incluido con Node.js)

---

## Backend
Entrar a la carpeta Backend, crear el entorno virtual (si se desea), activarlo y finalmente instalar las dependencias.
```
cd backend
python -m venv env
env\Scripts\activate
pip install -r requirements.txt
```

Una vez se tenga todo instalado, ejecutar el servidor de backend
```
uvicorn main:app --reload
```
El cual quedará disponible en:
```
http://localhost:8000

```

---

## Frontend
Abrir una nueva terminal e ir a la carpeta frontend, instalar las dependencias y finalmente ejecutar el proyecto:
```
cd frontend
npm install
npm run dev
```
El proyecto quedará disponible en:
```
http://localhost:5173

```
