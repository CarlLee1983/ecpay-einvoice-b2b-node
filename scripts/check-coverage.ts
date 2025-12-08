#!/usr/bin/env node
/**
 * Coverage threshold checker for Bun test coverage output
 * Parses Bun's --coverage output and fails if thresholds are not met
 */
import { spawn } from 'child_process'

const THRESHOLD = {
    functions: 80,
    lines: 80,
}

function parseCoverage(output: string): { functions: number; lines: number } | null {
    // Match the "All files" row in the coverage table
    const match = output.match(/All files\s+\|\s+([\d.]+)\s+\|\s+([\d.]+)/)
    if (!match) return null

    return {
        functions: parseFloat(match[1]),
        lines: parseFloat(match[2]),
    }
}

async function runTests(): Promise<string> {
    return new Promise((resolve, reject) => {
        const proc = spawn('bun', ['test', '--coverage', 'test/'], {
            stdio: ['inherit', 'pipe', 'pipe'],
        })

        let output = ''

        proc.stdout.on('data', (data) => {
            output += data.toString()
            process.stdout.write(data)
        })

        proc.stderr.on('data', (data) => {
            output += data.toString()
            process.stderr.write(data)
        })

        proc.on('close', (code) => {
            if (code !== 0) {
                reject(new Error(`Tests failed with exit code ${code}`))
            } else {
                resolve(output)
            }
        })
    })
}

async function main() {
    try {
        const output = await runTests()
        const coverage = parseCoverage(output)

        if (!coverage) {
            console.error('\n❌ Could not parse coverage output')
            process.exit(1)
        }

        console.log('\n📊 Coverage Summary:')
        console.log(`   Functions: ${coverage.functions}% (threshold: ${THRESHOLD.functions}%)`)
        console.log(`   Lines: ${coverage.lines}% (threshold: ${THRESHOLD.lines}%)`)

        let failed = false

        if (coverage.functions < THRESHOLD.functions) {
            console.error(`\n❌ Function coverage ${coverage.functions}% is below threshold ${THRESHOLD.functions}%`)
            failed = true
        }

        if (coverage.lines < THRESHOLD.lines) {
            console.error(`\n❌ Line coverage ${coverage.lines}% is below threshold ${THRESHOLD.lines}%`)
            failed = true
        }

        if (failed) {
            process.exit(1)
        }

        console.log('\n✅ Coverage thresholds met!')
    } catch {
        console.error('\n❌ Tests failed')
        process.exit(1)
    }
}

main()
