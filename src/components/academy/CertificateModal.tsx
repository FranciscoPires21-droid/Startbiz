import React, { useState } from 'react';
import { Award, CheckCircle2, Download, Lock, Trophy } from 'lucide-react';
import { BusinessKidsProgress } from '../../types';
import {
  BUSINESS_KIDS_MODULES,
  computeAcademyOverview,
} from '../../data/businessKidsLessons';
import { Button, Input, Modal } from '../ui';

interface CertificateModalProps {
  isOpen: boolean;
  progress: BusinessKidsProgress;
  defaultCompanyName?: string;
  onUpdateStudentName: (name: string) => void;
  onClose: () => void;
}

function downloadCertificatePng(studentName: string, points: number, earnedDate?: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 1400;
  canvas.height = 990;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Graphite & Emerald Certificate Canvas
  ctx.fillStyle = '#111113';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 14;
  ctx.strokeRect(34, 34, canvas.width - 68, canvas.height - 68);

  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 4;
  ctx.strokeRect(58, 58, canvas.width - 116, canvas.height - 116);

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(84, 84, canvas.width - 168, canvas.height - 168, 28);
  ctx.fill();

  ctx.fillStyle = '#047857';
  ctx.beginPath();
  ctx.roundRect(500, 130, 400, 46, 23);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ESCOLA BUSINESS KIDS', 700, 160);

  ctx.fillStyle = '#09090B';
  ctx.font = 'bold 56px sans-serif';
  ctx.fillText('Certificado de Conclusão', 700, 260);

  ctx.fillStyle = '#52525B';
  ctx.font = '600 24px sans-serif';
  ctx.fillText('Certificamos com orgulho que', 700, 330);

  ctx.fillStyle = '#047857';
  ctx.font = 'bold 54px sans-serif';
  ctx.fillText(studentName.trim() || 'Jovem Empreendedor(a)', 700, 420);

  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(350, 445);
  ctx.lineTo(1050, 445);
  ctx.stroke();

  ctx.fillStyle = '#27272A';
  ctx.font = '500 25px sans-serif';
  ctx.fillText(
    'concluiu com sucesso as 15 aulas dos 4 módulos do Programa Business Kids,',
    700,
    515
  );
  ctx.fillText(
    'dominando criação de ideias, marca, preços, vendas, finanças e sustentabilidade.',
    700,
    555
  );

  ctx.fillStyle = '#ECFDF5';
  ctx.beginPath();
  ctx.roundRect(450, 615, 500, 92, 18);
  ctx.fill();
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#09090B';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText(`15 / 15 Aulas  ·  ${points} Pontos  ·  4 Medalhas`, 700, 671);

  const formattedDate = earnedDate
    ? new Date(earnedDate).toLocaleDateString('pt-PT')
    : new Date().toLocaleDateString('pt-PT');

  ctx.fillStyle = '#71717A';
  ctx.font = '600 20px sans-serif';
  ctx.fillText(`Emitido em ${formattedDate}`, 360, 815);
  ctx.fillText('Programa Educativo Business Kids', 1040, 815);

  const link = document.createElement('a');
  link.download = 'certificado-business-kids.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  progress,
  defaultCompanyName,
  onUpdateStudentName,
  onClose,
}) => {
  const [nameInput, setNameInput] = useState(
    progress.studentName || defaultCompanyName || ''
  );

  const overview = computeAcademyOverview(progress);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      ariaLabel="Medalhas e Certificado Business Kids"
      headerLeft={
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-400 text-zinc-950 flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-zinc-950 dark:text-zinc-50">
              Medalhas &amp; Certificado Business Kids
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
              {overview.points} pontos acumulados · {overview.completedCount}/15 aulas concluídas
            </p>
          </div>
        </div>
      }
    >
      <div className="space-y-5">
        {/* Medalhas por Módulo */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Medalhas dos Módulos
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {BUSINESS_KIDS_MODULES.map((mod) => {
              const unlocked = overview.unlockedMedals.includes(mod.medalId);
              return (
                <div
                  key={mod.id}
                  className={`p-3.5 rounded-xl border flex items-start gap-3 transition-colors ${
                    unlocked
                      ? 'bg-amber-50/70 dark:bg-amber-500/10 border-amber-300 dark:border-amber-500/40'
                      : 'bg-zinc-50 dark:bg-[#18181B] border-zinc-200 dark:border-zinc-800 opacity-75'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      unlocked
                        ? 'bg-amber-400 text-zinc-950'
                        : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400'
                    }`}
                  >
                    {unlocked ? <Award className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50 truncate">
                        {mod.medalTitle}
                      </p>
                      {unlocked && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981] shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5 leading-snug">
                      {mod.medalDescription}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Certificado Final */}
        <div
          className={`rounded-xl border p-5 space-y-4 ${
            overview.hasCertificate
              ? 'bg-[#111113] text-white border-[#10B981]'
              : 'bg-zinc-50 dark:bg-[#18181B] border-zinc-200 dark:border-zinc-800'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p
                className={`text-xs font-semibold ${
                  overview.hasCertificate
                    ? 'text-[#10B981]'
                    : 'text-[#047857] dark:text-[#10B981]'
                }`}
              >
                Certificado Final (15/15 Aulas)
              </p>
              <h3
                className={`text-base font-bold mt-0.5 ${
                  overview.hasCertificate
                    ? 'text-white'
                    : 'text-zinc-950 dark:text-zinc-50'
                }`}
              >
                {overview.hasCertificate
                  ? 'Parabéns! O teu Certificado está desbloqueado!'
                  : `Faltam ${15 - overview.completedCount} aulas para desbloquear o Certificado`}
              </h3>
            </div>
            {overview.hasCertificate ? (
              <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
            ) : (
              <Lock className="w-5 h-5 text-zinc-400 shrink-0" />
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="input-certificate-student-name"
              className={`block text-xs font-semibold ${
                overview.hasCertificate
                  ? 'text-zinc-300'
                  : 'text-zinc-600 dark:text-zinc-300'
              }`}
            >
              Nome do(a) aluno(a) no Certificado:
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="flex-1">
                <Input
                  id="input-certificate-student-name"
                  type="text"
                  value={nameInput}
                  onChange={(e) => {
                    setNameInput(e.target.value);
                    onUpdateStudentName(e.target.value);
                  }}
                  placeholder="Ex.: Mariana Silva"
                />
              </div>
              <Button
                variant="primary"
                size="md"
                disabled={!overview.hasCertificate}
                onClick={() =>
                  downloadCertificatePng(
                    nameInput || 'Jovem Empreendedor(a)',
                    overview.points,
                    progress.certificateEarnedAt
                  )
                }
                leftIcon={<Download className="w-4 h-4" />}
              >
                Descarregar Certificado PNG
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
