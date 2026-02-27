import { useState } from 'react';
import { useTranslation, type Language } from '@/lib/i18n';
import { useTheme, predefinedThemes } from '@/lib/themes';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { 
  Menu, 
  Settings, 
  Moon, 
  Sun, 
  Globe, 
  Palette, 
  Store,
  User,
  Code,
  Check,
  Lock,
  ExternalLink,
  Sparkles,
  Plus
} from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export function SettingsMenu() {
  const { t, lang, changeLanguage } = useTranslation();
  const { 
    theme, 
    allThemes, 
    unlockedThemes, 
    isThemeUnlocked, 
    canCreateCustomThemes,
    setTheme, 
    unlockTheme,
    verifyUnlockCode,
    createCustomTheme
  } = useTheme();
  
  const [isDark, setIsDark] = useState(false);
  const [unlockCode, setUnlockCode] = useState('');
  const [codeError, setCodeError] = useState(false);
  const [codeSuccess, setCodeSuccess] = useState(false);
  const [showCreateTheme, setShowCreateTheme] = useState(false);
  const [customThemeName, setCustomThemeName] = useState('');
  const [customPrimary, setCustomPrimary] = useState('#8b5cf6');
  const [customSecondary, setCustomSecondary] = useState('#f3f0ff');
  const [customAccent, setCustomAccent] = useState('#a855f7');

  const handleThemeToggle = () => {
    setIsDark(!isDark);
    // Toggle dark class on html element
    document.documentElement.classList.toggle('dark');
  };

  const handleLanguageChange = (newLang: Language) => {
    changeLanguage(newLang);
  };

  const handleVerifyCode = () => {
    const success = verifyUnlockCode(unlockCode);
    if (success) {
      setCodeSuccess(true);
      setCodeError(false);
      setUnlockCode('');
    } else {
      setCodeError(true);
      setCodeSuccess(false);
    }
  };

  const handleCreateTheme = () => {
    if (!customThemeName) return;
    
    const hexToHsl = (hex: string): string => {
      const r = parseInt(hex.slice(1, 3), 16) / 255;
      const g = parseInt(hex.slice(3, 5), 16) / 255;
      const b = parseInt(hex.slice(5, 7), 16) / 255;
      
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      let h = 0, s = 0, l = (max + min) / 2;
      
      if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
          case r: h = (g - b) / d + (g < b ? 6 : 0); break;
          case g: h = (b - r) / d + 2; break;
          case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
      }
      
      return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
    };

    createCustomTheme({
      name: customThemeName,
      nameFr: customThemeName,
      primary: hexToHsl(customPrimary),
      secondary: hexToHsl(customSecondary),
      accent: hexToHsl(customAccent),
      background: '0 0% 100%',
      foreground: '240 10% 3.9%',
      card: '0 0% 100%',
      cardForeground: '240 10% 3.9%',
      border: '240 5.9% 90%',
      muted: '240 4.8% 95.9%',
      mutedForeground: '240 3.8% 46.1%',
      preview: `linear-gradient(135deg, ${customPrimary} 0%, ${customAccent} 100%)`,
    });

    setShowCreateTheme(false);
    setCustomThemeName('');
  };

  const paypalUrl = 'https://paypal.me/JivensonVertil';

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="hover:bg-primary/10">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            {t('settings.title')}
          </SheetTitle>
        </SheetHeader>

        <Tabs defaultValue="appearance" className="mt-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="appearance" className="flex items-center gap-1">
              <Palette className="h-4 w-4" />
              <span className="hidden sm:inline">{t('settings.theme')}</span>
            </TabsTrigger>
            <TabsTrigger value="language" className="flex items-center gap-1">
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline">{t('settings.language')}</span>
            </TabsTrigger>
            <TabsTrigger value="about" className="flex items-center gap-1">
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">{t('settings.about')}</span>
            </TabsTrigger>
          </TabsList>

          {/* Appearance Tab */}
          <TabsContent value="appearance" className="space-y-6 mt-4">
            {/* Dark Mode Toggle */}
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                {isDark ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                <div>
                  <p className="font-medium">{isDark ? t('settings.themeDark') : t('settings.themeLight')}</p>
                  <p className="text-sm text-muted-foreground">
                    {isDark ? 'Dark mode activado' : 'Light mode activado'}
                  </p>
                </div>
              </div>
              <Switch checked={isDark} onCheckedChange={handleThemeToggle} />
            </div>

            <Separator />

            {/* Theme Store */}
            <div>
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Store className="h-5 w-5" />
                {t('theme.store')}
              </h3>

              {/* Unlock Code Section */}
              {!canCreateCustomThemes && (
                <div className="mb-4 p-4 bg-muted rounded-lg">
                  <Label className="flex items-center gap-2 mb-2">
                    <Code className="h-4 w-4" />
                    {t('theme.unlockCode')}
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      value={unlockCode}
                      onChange={(e) => {
                        setUnlockCode(e.target.value);
                        setCodeError(false);
                        setCodeSuccess(false);
                      }}
                      placeholder={t('theme.codePlaceholder')}
                      className="flex-1"
                    />
                    <Button onClick={handleVerifyCode} size="sm">
                      {t('theme.verify')}
                    </Button>
                  </div>
                  {codeError && (
                    <Alert variant="destructive" className="mt-2">
                      <AlertDescription>{t('theme.invalidCode')}</AlertDescription>
                    </Alert>
                  )}
                  {codeSuccess && (
                    <Alert className="mt-2 bg-green-50 border-green-200">
                      <AlertDescription className="text-green-700">
                        {t('theme.code2002')}
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
              )}

              {/* Create Custom Theme Button */}
              {canCreateCustomThemes && (
                <Dialog open={showCreateTheme} onOpenChange={setShowCreateTheme}>
                  <DialogTrigger asChild>
                    <Button className="w-full mb-4" variant="outline">
                      <Plus className="h-4 w-4 mr-2" />
                      {t('theme.createCustom')}
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>{t('theme.createCustom')}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 mt-4">
                      <div>
                        <Label>{t('theme.customName')}</Label>
                        <Input
                          value={customThemeName}
                          onChange={(e) => setCustomThemeName(e.target.value)}
                          placeholder="Mi tema personalizado"
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <Label className="text-xs">{t('theme.customPrimary')}</Label>
                          <input
                            type="color"
                            value={customPrimary}
                            onChange={(e) => setCustomPrimary(e.target.value)}
                            className="w-full h-10 rounded cursor-pointer"
                          />
                        </div>
                        <div>
                          <Label className="text-xs">{t('theme.customSecondary')}</Label>
                          <input
                            type="color"
                            value={customSecondary}
                            onChange={(e) => setCustomSecondary(e.target.value)}
                            className="w-full h-10 rounded cursor-pointer"
                          />
                        </div>
                        <div>
                          <Label className="text-xs">{t('theme.customAccent')}</Label>
                          <input
                            type="color"
                            value={customAccent}
                            onChange={(e) => setCustomAccent(e.target.value)}
                            className="w-full h-10 rounded cursor-pointer"
                          />
                        </div>
                      </div>
                      <div 
                        className="h-20 rounded-lg"
                        style={{ background: `linear-gradient(135deg, ${customPrimary} 0%, ${customAccent} 100%)` }}
                      />
                      <Button onClick={handleCreateTheme} className="w-full">
                        {t('theme.saveTheme')}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              )}

              {/* Themes Grid */}
              <div className="grid grid-cols-2 gap-3">
                {allThemes.map((themeItem) => {
                  const isUnlocked = isThemeUnlocked(themeItem.id);
                  const isActive = theme.id === themeItem.id;
                  
                  return (
                    <button
                      key={themeItem.id}
                      onClick={() => isUnlocked && setTheme(themeItem)}
                      disabled={!isUnlocked}
                      className={`relative p-3 rounded-lg border-2 transition-all text-left ${
                        isActive 
                          ? 'border-primary ring-2 ring-primary/20' 
                          : isUnlocked 
                            ? 'border-border hover:border-primary/50' 
                            : 'border-border opacity-60 cursor-not-allowed'
                      }`}
                    >
                      <div 
                        className="h-12 rounded-md mb-2"
                        style={{ background: themeItem.preview }}
                      />
                      <p className="font-medium text-sm">{lang === 'fr' ? themeItem.nameFr : themeItem.name}</p>
                      <div className="flex items-center gap-1 mt-1">
                        {!isUnlocked && (
                          <Badge variant="secondary" className="text-xs">
                            <Lock className="h-3 w-3 mr-1" />
                            ${themeItem.price}
                          </Badge>
                        )}
                        {isUnlocked && !themeItem.isCustom && !isActive && (
                          <Badge variant="outline" className="text-xs">
                            {themeItem.isPremium ? t('theme.unlocked') : t('theme.free')}
                          </Badge>
                        )}
                        {isActive && (
                          <Badge className="text-xs bg-primary">
                            <Check className="h-3 w-3 mr-1" />
                            {t('theme.active')}
                          </Badge>
                        )}
                        {themeItem.isCustom && (
                          <Badge variant="secondary" className="text-xs">
                            <Sparkles className="h-3 w-3 mr-1" />
                            Custom
                          </Badge>
                        )}
                      </div>
                      
                      {/* PayPal link for locked themes */}
                      {!isUnlocked && themeItem.isPremium && (
                        <a
                          href={paypalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg opacity-0 hover:opacity-100 transition-opacity"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Button size="sm" className="gap-1">
                            {t('theme.buy')}
                            <ExternalLink className="h-3 w-3" />
                          </Button>
                        </a>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </TabsContent>

          {/* Language Tab */}
          <TabsContent value="language" className="space-y-4 mt-4">
            <div className="p-4 bg-muted rounded-lg">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Globe className="h-5 w-5" />
                {t('settings.language')}
              </h3>
              <div className="space-y-2">
                <button
                  onClick={() => handleLanguageChange('es')}
                  className={`w-full flex items-center justify-between p-3 rounded-lg border-2 transition-all ${
                    lang === 'es' 
                      ? 'border-primary bg-primary/5' 
                      : 'border-border hover:border-primary/30'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-2xl">🇪🇸</span>
                    <span className="font-medium">{t('settings.languageEs')}</span>
                  </span>
                  {lang === 'es' && <Check className="h-5 w-5 text-primary" />}
                </button>
                <button
                  onClick={() => handleLanguageChange('fr')}
                  className={`w-full flex items-center justify-between p-3 rounded-lg border-2 transition-all ${
                    lang === 'fr' 
                      ? 'border-primary bg-primary/5' 
                      : 'border-border hover:border-primary/30'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-2xl">🇫🇷</span>
                    <span className="font-medium">{t('settings.languageFr')}</span>
                  </span>
                  {lang === 'fr' && <Check className="h-5 w-5 text-primary" />}
                </button>
              </div>
            </div>
          </TabsContent>

          {/* About Tab */}
          <TabsContent value="about" className="space-y-4 mt-4">
            <div className="p-4 bg-muted rounded-lg text-center">
              <img 
                src="https://res.cloudinary.com/dcclzhsim/video/upload/e_loop/v1700000000/_users_6effaa63-f16b-4619-b303-f537c7d4ea75_generated_b188b2af-2c6c-4b18-b7fe-cf91b18a6cbd_generated_video_r5gcce.gif" 
                alt="Community Hub" 
                className="h-16 w-16 mx-auto mb-4"
              />
              <h3 className="font-bold text-xl mb-1">Community Hub</h3>
              <p className="text-muted-foreground text-sm mb-4">{t('settings.version')}</p>
              
              <Separator className="my-4" />
              
              <div className="space-y-2 text-sm">
                <p><span className="text-muted-foreground">{t('settings.developer')}:</span> <span className="font-medium">{t('settings.author')}</span></p>
                <p className="text-muted-foreground">© {t('settings.year')} {t('settings.rights')}</p>
              </div>
              
              <Separator className="my-4" />
              
              <a
                href={paypalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:underline"
              >
                <ExternalLink className="h-4 w-4" />
                {t('settings.donate')}
              </a>
            </div>
          </TabsContent>
        </Tabs>
      </SheetContent>
    </Sheet>
  );
}
