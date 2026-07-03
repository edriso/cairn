import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from '@/components/app-layout';
import { NowScreen } from '@/features/now/now-screen';
import { FocusScreen } from '@/features/focus/focus-screen';
import { BreatheScreen } from '@/features/breathe/breathe-screen';
import { ReflectScreen } from '@/features/reflect/reflect-screen';

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<NowScreen />} />
          <Route path="focus" element={<FocusScreen />} />
          <Route path="breathe" element={<BreatheScreen />} />
          <Route path="reflect" element={<ReflectScreen />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
