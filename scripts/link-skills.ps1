<#
.SYNOPSIS
unity-studio-kit/skills/ 정본을 로컬 전역(~/.claude/skills, ~/.agents/skills) 또는
개별 프로젝트의 스킬 디렉토리에 Windows 정션(Junction)으로 연결한다.

.EXAMPLE
.\scripts\link-skills.ps1 -Global

.EXAMPLE
.\scripts\link-skills.ps1 -ProjectPath "C:\monet5379\game-prototype\project-theseus-proto" -Tools claude,cursor,agents
#>
param(
    [switch]$Global,
    [string]$ProjectPath = "",
    [string[]]$Tools = @("claude", "cursor", "agents"),
    [switch]$Force
)

$ErrorActionPreference = "Stop"

$KitRoot = Split-Path -Parent $PSScriptRoot
$SkillsSource = Join-Path $KitRoot "skills"

if (-not (Test-Path $SkillsSource)) {
    throw "스킬 정본 디렉토리를 찾을 수 없습니다: $SkillsSource"
}

$SkillDirs = Get-ChildItem -Path $SkillsSource -Directory

function Link-ToDestination {
    param([string]$DestRoot)

    New-Item -ItemType Directory -Force -Path $DestRoot | Out-Null

    foreach ($dir in $SkillDirs) {
        $target = Join-Path $DestRoot $dir.Name
        if (Test-Path $target) {
            $item = Get-Item $target -Force
            if ($item.Attributes -band [IO.FileAttributes]::ReparsePoint) {
                if ($Force) {
                    cmd /c rmdir "$target" | Out-Null
                } else {
                    Write-Host "[skip] 이미 정션 존재: $target"
                    continue
                }
            } else {
                Write-Warning "[skip] 일반 디렉토리 존재(수동 정리 필요): $target"
                continue
            }
        }

        New-Item -ItemType Junction -Path $target -Target $dir.FullName | Out-Null
        Write-Host "[link] $target -> $($dir.FullName)"
    }

    # ponytail-locale-ko.md 하드링크/복사 안내용 (상위 경로 참조 호환)
    $localeSrc = Join-Path $SkillsSource "ponytail-locale-ko.md"
    $localeDst = Join-Path $DestRoot "ponytail-locale-ko.md"
    if ((Test-Path $localeSrc) -and (-not (Test-Path $localeDst) -or $Force)) {
        Copy-Item -Force $localeSrc $localeDst
    }
}

$Destinations = @()

if ($Global) {
    $Destinations += (Join-Path $HOME ".claude\skills")
    $Destinations += (Join-Path $HOME ".agents\skills")
    $Destinations += (Join-Path $HOME ".gemini\config\skills")
}

if ($ProjectPath -ne "") {
    if (-not (Test-Path $ProjectPath)) {
        throw "프로젝트 경로를 찾을 수 없습니다: $ProjectPath"
    }
    foreach ($t in $Tools) {
        switch ($t.ToLower()) {
            "claude" { $Destinations += (Join-Path $ProjectPath ".claude\skills") }
            "cursor" { $Destinations += (Join-Path $ProjectPath ".cursor\skills") }
            "agents" { $Destinations += (Join-Path $ProjectPath ".agents\skills") }
            default  { Write-Warning "알 수 없는 도구: $t (claude|cursor|agents 중 선택)" }
        }
    }
}

if ($Destinations.Count -eq 0) {
    Write-Host "사용법: .\scripts\link-skills.ps1 -Global  또는  -ProjectPath <경로> [-Tools claude,cursor,agents]"
    exit 0
}

foreach ($dest in ($Destinations | Select-Object -Unique)) {
    Write-Host "`n=== 연결 대상: $dest ==="
    Link-ToDestination -DestRoot $dest
}

Write-Host "`n완료: 총 $($SkillDirs.Count)개 공통 스킬을 연결했습니다."
