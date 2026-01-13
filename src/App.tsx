import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Popcorn, MapPin, Sparkle } from '@phosphor-icons/react'

type Park = 'disneyland' | 'disneysea'

interface PopcornFlavor {
  flavor: string
  location: string
  park: Park
}

const popcornData: PopcornFlavor[] = [
  { flavor: 'キャラメル', location: 'ワールドバザール', park: 'disneyland' },
  { flavor: 'ソルト', location: 'トゥモローランド', park: 'disneyland' },
  { flavor: 'ハニー', location: 'プーさんのハニーハント前', park: 'disneyland' },
  { flavor: 'カレー', location: 'アドベンチャーランド', park: 'disneyland' },
  { flavor: 'ストロベリーミルク', location: 'ファンタジーランド', park: 'disneyland' },
  { flavor: 'しょうゆバター', location: 'ウエスタンランド', park: 'disneyland' },
  { flavor: 'チョコレート', location: 'トゥーンタウン', park: 'disneyland' },
  { flavor: 'ブラックペッパー', location: 'クリッターカントリー', park: 'disneyland' },
  
  { flavor: 'キャラメル＆チーズ', location: 'メディテレーニアンハーバー', park: 'disneysea' },
  { flavor: 'ソルト', location: 'アメリカンウォーターフロント', park: 'disneysea' },
  { flavor: 'カレー', location: 'アラビアンコースト', park: 'disneysea' },
  { flavor: 'ハーブトマト', location: 'ポルトパラディーゾ', park: 'disneysea' },
  { flavor: 'ガーリックシュリンプ', location: 'ロストリバーデルタ', park: 'disneysea' },
  { flavor: 'ミルクチョコレート', location: 'マーメイドラグーン', park: 'disneysea' },
  { flavor: 'ブラックペッパー', location: 'ミステリアスアイランド', park: 'disneysea' },
  { flavor: 'バター醤油', location: 'ポートディスカバリー', park: 'disneysea' },
]

function App() {
  const [selectedFlavor, setSelectedFlavor] = useState<PopcornFlavor | null>(null)
  const [animationKey, setAnimationKey] = useState(0)

  const getRandomFlavor = (park: Park) => {
    const parkFlavors = popcornData.filter(f => f.park === park)
    const randomFlavor = parkFlavors[Math.floor(Math.random() * parkFlavors.length)]
    setSelectedFlavor(randomFlavor)
    setAnimationKey(prev => prev + 1)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/10 to-primary/5 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" 
           style={{
             backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
             backgroundSize: '32px 32px'
           }} 
      />
      
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-6 md:p-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 md:mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <Popcorn size={40} weight="fill" className="text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              ポップコーンファインダー
            </h1>
            <Sparkle size={32} weight="fill" className="text-accent-foreground" />
          </div>
          <p className="text-muted-foreground text-lg">
            パークを選んでフレーバーを見つけよう！
          </p>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-4 mb-12 w-full max-w-2xl">
          <Button
            size="lg"
            onClick={() => getRandomFlavor('disneyland')}
            className="flex-1 h-16 text-lg font-semibold bg-gradient-to-r from-[oklch(0.25_0.08_265)] to-[oklch(0.35_0.12_280)] hover:from-[oklch(0.30_0.10_265)] hover:to-[oklch(0.40_0.14_280)] text-white shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <Sparkle size={24} weight="fill" className="mr-2" />
            ディズニーランド
          </Button>
          <Button
            size="lg"
            onClick={() => getRandomFlavor('disneysea')}
            className="flex-1 h-16 text-lg font-semibold bg-gradient-to-r from-secondary to-[oklch(0.45_0.18_200)] hover:from-[oklch(0.55_0.17_210)] hover:to-[oklch(0.50_0.20_195)] text-white shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <Sparkle size={24} weight="fill" className="mr-2" />
            ディズニーシー
          </Button>
        </div>

        <AnimatePresence mode="wait">
          {selectedFlavor ? (
            <motion.div
              key={animationKey}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ 
                type: 'spring',
                stiffness: 300,
                damping: 25
              }}
              className="w-full max-w-md"
            >
              <Card className="overflow-hidden shadow-2xl border-2 border-primary/20">
                <div className={`h-3 ${selectedFlavor.park === 'disneyland' ? 'bg-gradient-to-r from-[oklch(0.25_0.08_265)] to-[oklch(0.35_0.12_280)]' : 'bg-gradient-to-r from-secondary to-[oklch(0.45_0.18_200)]'}`} />
                <div className="p-8 bg-gradient-to-br from-card via-white to-accent/5">
                  <div className="flex items-center justify-center mb-6">
                    <Popcorn size={64} weight="fill" className="text-primary" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-semibold text-center mb-6 text-foreground">
                    {selectedFlavor.flavor}
                  </h2>
                  <div className="flex items-start gap-3 bg-muted/50 rounded-lg p-4">
                    <MapPin size={24} weight="fill" className="text-accent-foreground mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">販売エリア</p>
                      <p className="text-lg font-medium text-foreground">{selectedFlavor.location}</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center text-muted-foreground"
            >
              <Popcorn size={80} weight="thin" className="mx-auto mb-4 opacity-30" />
              <p className="text-lg">パークを選んでください</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default App