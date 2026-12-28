# CI / headless 빌드 스크립트 (Unity 6 LTS)

`unity-build-pipeline` 상세: CLI 인자·플랫폼 지정·버전 스탬프·올바른 exit code를 주는
재사용 Editor 빌드 스크립트이다. `BuildPipeline.BuildPlayer`와 에디터 커맨드라인 인자를
기준으로 한다.

Kit에서 수정·한글화했다. 원본: [awesome-gamedev-agent-skills — ci-build-script.md](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/main/skills/unity/unity-build-pipeline/references/ci-build-script.md) (Apache-2.0).

## 인자 받는 빌드 메서드

```csharp
using System;
using System.Linq;
using UnityEditor;
using UnityEditor.Build.Reporting;
using UnityEngine;

public static class CIBuild
{
    // 호출 예: -executeMethod CIBuild.Run -buildTarget win64 -out Builds/Game.exe -buildVersion 1.2.3
    public static void Run()
    {
        string[] args = Environment.GetCommandLineArgs();

        string outPath   = ArgValue(args, "-out", "Builds/Game.exe");
        string version   = ArgValue(args, "-buildVersion", PlayerSettings.bundleVersion);
        bool   dev       = args.Contains("-dev");

        // 타깃은 Unity가 시작할 때 -buildTarget으로 정해진다. 빠지면 엉뚱한 플랫폼을 빌드하므로 막는다
        if (!args.Contains("-buildTarget"))
            throw new ArgumentException("-buildTarget is required");
        BuildTarget target = EditorUserBuildSettings.activeBuildTarget;

        PlayerSettings.bundleVersion = version;

        var options = new BuildPlayerOptions
        {
            scenes = EnabledScenes(),
            locationPathName = outPath,
            target = target,
            options = dev ? BuildOptions.Development : BuildOptions.None,
        };

        BuildReport report = BuildPipeline.BuildPlayer(options);
        BuildSummary s = report.summary;

        if (s.result == BuildResult.Succeeded)
        {
            Debug.Log($"[CIBuild] OK {version} -> {outPath} ({s.totalSize} bytes)");
            EditorApplication.Exit(0);
        }
        else
        {
            Debug.LogError($"[CIBuild] FAILED: {s.totalErrors} errors, result={s.result}");
            EditorApplication.Exit(1);
        }
    }

    private static string[] EnabledScenes() =>
        EditorBuildSettings.scenes.Where(sc => sc.enabled).Select(sc => sc.path).ToArray();

    private static string ArgValue(string[] args, string key, string fallback)
    {
        int i = Array.IndexOf(args, key);
        return (i >= 0 && i + 1 < args.Length) ? args[i + 1] : fallback;
    }
}
```

## CI에서 호출

```bash
# 메서드 안 EditorApplication.Exit가 에디터를 종료하고 exit code를 정한다
Unity -batchmode -nographics \
  -projectPath "$CI_PROJECT_DIR" \
  -executeMethod CIBuild.Run \
  -buildTarget win64 -out "Builds/Win/Game.exe" -buildVersion "1.2.$BUILD_NUMBER" \
  -logFile - || exit 1
```

- `-logFile -`로 로그를 stdout에 보내 CI가 수집하게 한다.
- exit code는 메서드 안 `EditorApplication.Exit(code)`가 신뢰할 만한다. `-quit`만 쓰면 로그에 에러가 있어도 0이 나올 수 있다.
- 클린 러너에서는 빌드 전에 Unity 라이선스 활성화(`-username`/`-password`/`-serial` 또는 라이선스 파일)를 **별 단계**로 둔다.

## Addressables 콘텐츠 빌드 (쓸 때)

```csharp
using UnityEditor.AddressableAssets.Settings;

// 플레이어 빌드 **전에** Addressables 번들을 빌드. 안 하면 런타임 로드가 실패할 수 있음
public static void BuildContent()
{
    AddressableAssetSettings.BuildPlayerContent(out var result);
    if (!string.IsNullOrEmpty(result.Error))
        throw new Exception($"Addressables build failed: {result.Error}");
}
```

## 주의

- 배치 모드에서는 [`SwitchActiveBuildTarget`](https://docs.unity3d.com/6000.3/Documentation/ScriptReference/EditorUserBuildSettings.SwitchActiveBuildTarget.html)을 쓸 수 없다. `-buildTarget`으로 정하고, 플랫폼마다 에디터를 따로 실행한다.
- `-buildTarget` 값은 [명령줄 인자 문서](https://docs.unity3d.com/6000.3/Documentation/Manual/EditorCommandLineArguments.html)의 이름(`win64` · `osxuniversal` · `linux64` · `android` 등)을 쓴다.
- 커스텀 인자 이름은 Unity 인자와 겹치지 않게 한다. `-version`은 에디터 버전만 출력하고 끝나는 Unity 인자이다.
- `Environment.GetCommandLineArgs()`에는 Unity 자체 플래그도 포함된다. 커스텀 키만 매칭한다.
- 빌드 서버에 플랫폼 모듈(IL2CPP 툴체인, Android SDK/NDK 등)이 없으면 늦게 툴체인 에러로 실패한다.
- 타이틀 `AGENTS.md`에 Unity 루트·프록시 타깃(예: Switch → Win64)이 있으면 샘플 경로·타깃보다 **프로젝트가 이긴다**.
